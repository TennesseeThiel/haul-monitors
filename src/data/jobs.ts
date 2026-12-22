import type { ImageMetadata } from 'astro';
import list from './jobs.json';
import { services } from './services';

type Media = {
  /** 'video' plays public/jobs/<file>.mp4. Both kinds need a picture at src/assets/jobs/<file>.jpg. */
  type: 'photo' | 'video';
  file: string;
  /** What the picture shows, for people who can't see it */
  alt: string;
};
export type Job = {
  /** Day it was added, like 2026-12-22 */
  added: string;
  /** Pages it shows on, like appliance-removal */
  services: string[];
  /** Also show it on the homepage */
  home?: boolean;
  /** One short sentence under the picture */
  caption: string;
  /** One picture or video, or exactly two photos: before, then after */
  media: Media[];
};

const pictures = import.meta.glob<ImageMetadata>('../assets/jobs/*.jpg', { eager: true, import: 'default' });

// A typo here would put a hole in a live page, so stop the build instead.
const jobs = (list as Job[]).map((job) => {
  const wrong = (why: string) => new Error(`jobs.json, "${job.caption}": ${why}`);
  if (!job.caption || !/^\d{4}-\d\d-\d\d$/.test(job.added)) throw wrong('needs a caption and a day like 2026-12-22');
  if (!job.services.length && !job.home) throw wrong('has no page to show on');
  for (const slug of job.services) if (!services.some((s) => s.slug === slug)) throw wrong(`there is no page called ${slug}`);
  if (job.media.length !== 1 && !(job.media.length === 2 && job.media.every((m) => m.type === 'photo'))) throw wrong('needs one picture or video, or two photos');
  const media = job.media.map((m) => {
    const picture = pictures[`../assets/jobs/${m.file}.jpg`];
    if (!picture) throw wrong(`src/assets/jobs/${m.file}.jpg is missing`);
    if (!m.alt) throw wrong(`${m.file} needs alt text`);
    return { ...m, picture };
  });
  return { ...job, media };
}).sort((a, b) => b.added.localeCompare(a.added));

export type ShownJob = (typeof jobs)[number];
export const jobsFor = (slug: string) => jobs.filter((job) => job.services.includes(slug)).slice(0, 6);

/** Enough to fill one row on a wide screen. A before and after takes two of the four spots. */
let spots = 4;
export const homeJobs = jobs.filter((job) => job.home && (spots -= job.media.length) >= 0);
