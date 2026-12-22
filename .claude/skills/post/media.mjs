// Prepares photos and videos from drop/ for the website and for social media.
// Every copy it writes is re-encoded without metadata, because phone files carry GPS locations.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs, promisify } from 'node:util';
import sharp from 'sharp';

const run = promisify(execFile);
const ROOT = process.env.POST_ROOT ?? resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const DROP = join(ROOT, 'drop');
const LOOK = join(DROP, 'look');
const READY = join(DROP, 'ready');
const DONE = join(DROP, 'done');
const LOG = join(DROP, 'log.json');
const PHOTO = /\.(jpe?g|png|webp|heic|heif|tiff?)$/i;
const VIDEO = /\.(mp4|mov|m4v|webm|3gp)$/i;

const USAGE = `node .claude/skills/post/media.mjs <command>
  scan                                  list new files and make pictures of them to look at
  look <video> [--start s] [--seconds n]  more frames from one part of a video
  photo <file> site|spot|social <name>  [--rotate 90] [--crop left,top,width,height (percent)] [--ratio 4:5] [--pad]
  video <file> site|social <name>       [--start s] [--seconds n] [--sound] [--rotate 90] [--still s]
  log <file or id> '<json>'             add to what is recorded about a file
  done <file>                           move a finished original to drop/done
  check                                 make sure jobs.json and the website's files match`;

const fail = (message) => { console.error(message); process.exit(1); };
const show = (path) => relative(ROOT, path).replaceAll('\\', '/');

/** winget puts ffmpeg here, and a window opened before the install does not know that yet. */
function tool(name) {
  const local = join(process.env.LOCALAPPDATA ?? '', 'Microsoft/WinGet/Links', `${name}.exe`);
  return existsSync(local) ? local : name;
}
const ffmpeg = (...args) => run(tool('ffmpeg'), ['-v', 'error', '-nostdin', '-y', ...args], { maxBuffer: 1e8 });

async function idOf(path) {
  const hash = createHash('sha256');
  for await (const piece of createReadStream(path)) hash.update(piece);
  return hash.digest('hex').slice(0, 16);
}

const readLog = async () => (existsSync(LOG) ? JSON.parse(await readFile(LOG, 'utf8')) : {});
async function writeLog(log) {
  await writeFile(`${LOG}.new`, JSON.stringify(log, null, 2));
  await rename(`${LOG}.new`, LOG);
}

function original(given) {
  const path = [resolve(given), resolve(ROOT, given), resolve(DROP, given)].find((p) => existsSync(p));
  return path ?? fail(`Can't find ${given}`);
}

/** Loose files, plus one level of folders. A folder is one job. */
async function newFiles() {
  const own = new Set([LOOK, READY, DONE]);
  const files = [];
  for (const item of await readdir(DROP, { withFileTypes: true })) {
    const path = join(DROP, item.name);
    if (item.isFile()) files.push({ path });
    else if (item.isDirectory() && !own.has(path))
      for (const inner of await readdir(path, { withFileTypes: true }))
        if (inner.isFile()) files.push({ path: join(path, inner.name), job: item.name });
  }
  return files.sort((a, b) => a.path.localeCompare(b.path));
}

/** Plain pixels between steps, so a photo is only compressed once. */
const pixels = (image) => image.raw().toBuffer({ resolveWithObject: true });
const again = ({ data, info }) => sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });

/** sharp can't read iPhone HEIC files, so ffmpeg opens those. It also applies their rotation. */
async function openPhoto(path, id) {
  if (!/\.hei[cf]$/i.test(path)) return pixels(sharp(path).autoOrient().toColourspace('srgb'));
  await mkdir(LOOK, { recursive: true });
  const png = join(LOOK, `${id}.png`);
  if (!existsSync(png)) await ffmpeg('-i', path, '-frames:v', '1', '-update', '1', png);
  return pixels(sharp(png).autoOrient().toColourspace('srgb'));
}

async function probe(path) {
  const { stdout } = await run(tool('ffprobe'), ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', path], { maxBuffer: 1e8 });
  const { streams, format } = JSON.parse(stdout);
  const video = streams.find((s) => s.codec_type === 'video' && !s.disposition?.attached_pic);
  if (!video) fail(`${basename(path)} has no picture in it`);
  const turn = Math.abs(video.side_data_list?.find((d) => d.rotation !== undefined)?.rotation ?? 0) % 180 === 90;
  return {
    seconds: Number(format.duration),
    width: turn ? video.height : video.width,
    height: turn ? video.width : video.height,
    sound: streams.some((s) => s.codec_type === 'audio'),
    hdr: ['arib-std-b67', 'smpte2084'].includes(video.color_transfer),
  };
}

/** Sheets of nine frames, a second apart unless the video is long, big enough to read a plate or a house number. */
async function frames(path, id, { start = 0, seconds }) {
  const info = await probe(path);
  const length = Math.min(seconds ?? info.seconds, info.seconds - start);
  if (!(length > 0)) fail(`The video is only ${info.seconds} seconds long`);
  const every = Math.max(length / 54, Math.min(1, length / 9));
  await mkdir(LOOK, { recursive: true });
  const name = `${id}-${Math.round(start)}-${Math.round(length)}`;
  await ffmpeg('-ss', `${start}`, '-t', `${length}`, '-i', path, '-an',
    '-vf', `fps=1/${every},scale=640:640:force_original_aspect_ratio=decrease,pad=640:640:(ow-iw)/2:(oh-ih)/2,tile=3x3`,
    '-fps_mode', 'vfr', join(LOOK, `${name}-%02d.jpg`));
  const sheets = (await readdir(LOOK)).filter((f) => f.startsWith(`${name}-`) && f.endsWith('.jpg')).sort();
  return { ...info, secondsBetweenFrames: Number(every.toFixed(2)), look: sheets.map((f) => show(join(LOOK, f))) };
}

async function scan() {
  await mkdir(DROP, { recursive: true });
  const log = await readLog();
  const found = [], notes = [], skipped = [], ids = new Map();
  for (const { path, job } of await newFiles()) {
    if (/\.txt$/i.test(path)) { notes.push({ file: show(path), says: await readFile(path, 'utf8') }); continue; }
    const kind = PHOTO.test(path) ? 'photo' : VIDEO.test(path) ? 'video' : null;
    if (!kind) { if (path !== LOG && path !== `${LOG}.new`) skipped.push({ file: show(path), why: 'not a photo or video' }); continue; }
    try {
      const id = await idOf(path);
      const item = { file: show(path), id, kind, ...(job && { job }), ...(log[id] && { alreadyInLog: log[id] }), ...(ids.has(id) && { sameAs: ids.get(id) }) };
      ids.set(id, item.file);
      if (kind === 'photo') {
        const opened = await openPhoto(path, id);
        const look = join(LOOK, `${id}.jpg`);
        await mkdir(LOOK, { recursive: true });
        await again(opened).resize(1800, 1800, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 85 }).toFile(look);
        Object.assign(item, { width: opened.info.width, height: opened.info.height, look: [show(look)] });
      } else Object.assign(item, await frames(path, id, {}));
      found.push(item);
    } catch (problem) {
      skipped.push({ file: show(path), why: `could not open it: ${String(problem.stderr || problem.message).trim().split('\n').at(-1)}` });
    }
  }
  console.log(JSON.stringify({ found, notes, skipped }, null, 2));
}

function percentBox(text, { width, height }) {
  const box = text.split(',').map(Number);
  const [left, top, w, h] = box;
  if (box.length !== 4 || box.some((n) => !(n >= 0)) || !w || !h || left + w > 100 || top + h > 100) fail('--crop needs left,top,width,height as percentages of the photo');
  return { left: Math.round((left * width) / 100), top: Math.round((top * height) / 100), width: Math.floor((w * width) / 100), height: Math.floor((h * height) / 100) };
}

/** The website keeps its files forever, so a name can only be used once. */
async function sitePath(folder, file) {
  const path = join(ROOT, folder, file);
  if (existsSync(path)) fail(`${show(path)} already exists. Pick another name.`);
  await mkdir(dirname(path), { recursive: true });
  return path;
}

async function photo(path, where, name, options) {
  let opened = await openPhoto(path, await idOf(path));
  if (options.rotate) opened = await pixels(again(opened).rotate(Number(options.rotate)));
  if (options.crop) opened = await pixels(again(opened).extract(percentBox(options.crop, opened.info)));
  const { info } = opened;
  let out = again(opened), to;
  if (where === 'site') {
    to = await sitePath('src/assets/jobs', `${name}.jpg`);
    out = out.resize(2000, 2000, { fit: 'inside', withoutEnlargement: true });
  } else if (where === 'spot') {
    // The main photos in the pages themselves. The truck one fills the whole screen.
    to = await sitePath('src/assets', `${name}.jpg`);
    out = out.resize(2800, 2800, { fit: 'inside', withoutEnlargement: true });
  } else {
    // Instagram refuses photos taller than 4:5 or wider than 1.91:1.
    const [a, b] = (options.ratio ?? '').split(':').map(Number);
    const ratio = Math.min(1.91, Math.max(0.8, a && b ? a / b : info.width / info.height));
    const width = Math.min(1440, options.pad ? 1440 : Math.floor(Math.min(info.width, info.height * ratio)));
    if (width < 320) fail('This photo is too small for Instagram');
    await mkdir(READY, { recursive: true });
    to = join(READY, `${name}.jpg`);
    out = out.resize(width, Math.ceil(width / ratio), { fit: options.pad ? 'contain' : 'cover', background: '#fff1de' });
  }
  // Without withMetadata, sharp drops GPS and everything else, and converts to sRGB.
  await out.flatten({ background: '#fff' }).jpeg({ quality: 88, mozjpeg: true }).toFile(to);
  const check = await sharp(to).metadata();
  if (check.exif || check.xmp || check.iptc) fail(`${show(to)} still has metadata. Don't use it.`);
  console.log(JSON.stringify({ wrote: show(to), width: check.width, height: check.height, bytes: (await stat(to)).size }));
}

async function video(path, where, name, options) {
  const info = await probe(path);
  const start = Number(options.start ?? 0);
  const site = where === 'site';
  const seconds = Math.min(Number(options.seconds ?? Infinity), info.seconds - start, site ? 20 : 90);
  if (!(seconds >= 3)) fail(`That leaves ${seconds.toFixed(1)} seconds. Instagram and Facebook need at least 3.`);
  const turn = { 90: 'transpose=1,', 180: 'hflip,vflip,', 270: 'transpose=2,' }[options.rotate ?? ''] ?? '';
  const tall = (info.height > info.width) !== ['90', '270'].includes(options.rotate);
  const [w, h] = site ? (tall ? [720, 1280] : [1280, 720]) : tall ? [1080, 1920] : [1920, 1080];
  // iPhones record HDR, which looks washed out unless it is converted.
  const hdr = info.hdr ? 'zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,' : '';
  const filter = `${hdr}${turn}scale=${w}:${h}:force_original_aspect_ratio=decrease:force_divisible_by=2,fps=30,format=yuv420p`;
  const sound = !site && options.sound && info.sound;
  const to = site ? await sitePath('public/jobs', `${name}.mp4`) : join(READY, `${name}.mp4`);
  const poster = site && await sitePath('src/assets/jobs', `${name}.jpg`);
  await mkdir(dirname(to), { recursive: true });
  await ffmpeg('-ss', `${start}`, '-t', `${seconds}`, '-i', path,
    ...(site || sound ? [] : ['-f', 'lavfi', '-t', `${seconds}`, '-i', 'anullsrc=r=48000:cl=stereo']),
    '-map', '0:v:0', ...(site ? ['-an'] : ['-map', sound ? '0:a:0' : '1:a:0', '-c:a', 'aac', '-b:a', '128k', '-ar', '48000', '-ac', '2']),
    '-dn', '-sn', '-map_metadata', '-1', '-map_chapters', '-1',
    '-vf', filter, '-c:v', 'libx264', '-preset', 'medium', '-crf', site ? '28' : '21', '-maxrate', site ? '2500k' : '8M', '-bufsize', site ? '5M' : '16M',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', to);
  if (poster) {
    const { stdout } = await run(tool('ffmpeg'), ['-v', 'error', '-i', to, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], { encoding: 'buffer', maxBuffer: 1e8 });
    await sharp(stdout).jpeg({ quality: 85, mozjpeg: true }).toFile(poster);
  }
  // Google gets one photo instead of the video, so save a frame of the finished clip.
  const still = !site && join(READY, `${name}-still.jpg`);
  if (still) {
    const { stdout } = await run(tool('ffmpeg'), ['-v', 'error', '-ss', `${Math.min(Number(options.still ?? 1), seconds - 0.5)}`, '-i', to, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], { encoding: 'buffer', maxBuffer: 1e8 });
    const frame = await sharp(stdout).metadata();
    await sharp(stdout).resize(frame.width, Math.min(frame.height, Math.round(frame.width * 1.25)), { fit: 'cover' }).jpeg({ quality: 88, mozjpeg: true }).toFile(still);
  }
  const { stdout: tags } = await run(tool('ffprobe'), ['-v', 'error', '-show_entries', 'format_tags:stream_tags', '-of', 'json', to]);
  if (/location|gps|\+\d+\.\d+-\d+/i.test(tags)) fail(`${show(to)} still has a location in it. Don't use it.`);
  const made = await probe(to), bytes = (await stat(to)).size;
  if (bytes > (site ? 25 * 2 ** 20 : 100 * 2 ** 20)) fail(`${show(to)} is too big (${bytes} bytes). Use fewer seconds.`);
  console.log(JSON.stringify({ wrote: show(to), ...(poster && { poster: show(poster) }), ...(still && { still: show(still) }), seconds: made.seconds, width: made.width, height: made.height, sound, bytes }));
}

async function note(ref, json) {
  const log = await readLog();
  const known = /^[0-9a-f]{16}$/.test(ref) && log[ref];
  const id = known ? ref : await idOf(original(ref));
  const more = JSON.parse(json);
  const entry = log[id] ??= { file: basename(ref), first: new Date().toISOString() };
  for (const [key, value] of Object.entries(more))
    entry[key] = value && typeof value === 'object' && !Array.isArray(value) ? { ...entry[key], ...value } : value;
  entry.updated = new Date().toISOString();
  await writeLog(log);
  console.log(JSON.stringify({ [id]: entry }, null, 2));
}

async function done(given) {
  const path = original(given);
  if (dirname(path) !== DROP && dirname(dirname(path)) !== DROP) fail('Only files in drop/ can be marked done');
  const id = await idOf(path);
  if (!(await readLog())[id]) fail('Record what happened to this file first, with the log command');
  await mkdir(DONE, { recursive: true });
  let to = join(DONE, basename(path));
  for (let n = 2; existsSync(to); n++) to = join(DONE, `${basename(path, extname(path))} (${n})${extname(path)}`);
  await rename(path, to);
  for (const f of existsSync(LOOK) ? await readdir(LOOK) : []) if (f.startsWith(id)) await rm(join(LOOK, f));
  console.log(JSON.stringify({ moved: show(to) }));
}

/** The build stops on a missing picture by itself, but it can't see videos. */
async function check() {
  const jobs = JSON.parse(await readFile(join(ROOT, 'src/data/jobs.json'), 'utf8'));
  const media = jobs.flatMap((job) => job.media);
  const inFolder = async (folder, end) => (existsSync(join(ROOT, folder)) ? await readdir(join(ROOT, folder)) : []).filter((f) => f.endsWith(end)).map((f) => basename(f, end));
  const clips = await inFolder('public/jobs', '.mp4'), pictures = await inFolder('src/assets/jobs', '.jpg');
  const problems = [
    ...media.filter((m) => !pictures.includes(m.file)).map((m) => `src/assets/jobs/${m.file}.jpg is missing`),
    ...media.filter((m) => m.type === 'video' && !clips.includes(m.file)).map((m) => `public/jobs/${m.file}.mp4 is missing`),
    ...clips.filter((f) => !media.some((m) => m.type === 'video' && m.file === f)).map((f) => `public/jobs/${f}.mp4 is not used, but anyone could open it`),
    ...pictures.filter((f) => !media.some((m) => m.file === f)).map((f) => `src/assets/jobs/${f}.jpg is not used`),
  ];
  if (problems.length) fail(problems.join('\n'));
  console.log(`OK: ${jobs.length} jobs, ${pictures.length} pictures, ${clips.length} videos`);
}

const { values: options, positionals: [command, file, where, name] } = parseArgs({
  allowPositionals: true,
  options: {
    start: { type: 'string' }, seconds: { type: 'string' }, still: { type: 'string' }, rotate: { type: 'string' }, crop: { type: 'string' },
    ratio: { type: 'string' }, pad: { type: 'boolean' }, sound: { type: 'boolean' },
  },
});
if (options.rotate && !['90', '180', '270'].includes(options.rotate)) fail('--rotate can be 90, 180 or 270');
for (const key of ['start', 'seconds', 'still']) if (options[key] !== undefined && !(Number(options[key]) >= 0)) fail(`--${key} needs a number`);

if (command === 'scan') await scan();
else if (command === 'look' && file) {
  const path = original(file);
  console.log(JSON.stringify(await frames(path, await idOf(path), { start: Number(options.start ?? 0), seconds: options.seconds && Number(options.seconds) }), null, 2));
} else if ((command === 'photo' || command === 'video') && file && ['site', 'social', ...(command === 'photo' ? ['spot'] : [])].includes(where)) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name ?? '')) fail('The name can only have small letters, numbers and dashes');
  await (command === 'photo' ? photo : video)(original(file), where, name, options);
} else if (command === 'log' && file && where) await note(file, where);
else if (command === 'done' && file) await done(file);
else if (command === 'check') await check();
else fail(USAGE);
