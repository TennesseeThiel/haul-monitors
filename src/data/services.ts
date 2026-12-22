import type { ServicePage } from './page-types';

/** Size examples below follow the floor estimates in pricing.ts. If those numbers change, check these too. */
export const services: ServicePage[] = [
  {
    slug: 'junk-removal',
    related: ['curbside-junk-pickup', 'appliance-removal'],
    name: 'Furniture and junk removal',
    blurb: 'Couches, mattresses, bags, boxes, all of it.',
    title: 'Furniture & Mattress Removal in Tempe | Haul Monitors',
    description:
      'Couches, mattresses, bags and boxes hauled from your home in Tempe and nearby cities. Loads start at $100, and the crew confirms your price in person.',
    heading: 'Furniture, mattress and junk removal in Tempe',
    intro:
      "Show us what's going and we'll carry it out, load it and drive it away. It can be one ugly couch or a whole house worth of stuff.",
    takes: [
      'Couches, sectionals and recliners',
      'Mattresses, box springs and bed frames',
      'Dressers, desks and dining tables',
      'TVs and home electronics',
      'Bagged trash and full boxes',
      'Rugs and rolled-up carpet',
      'Patio furniture and old grills, without the propane tank',
      'Branches, clippings and other yard waste',
    ],
    sections: [
      {
        heading: 'What couch, mattress and furniture removal costs',
        body: "Price goes by how much of the truck floor your stuff covers. One couch or one mattress is about a Small, $100 to $125. A couch, a mattress and a dresser together land around a Medium, $175 to $275. Add a desk, a second dresser and ten boxes and you're likely at a Large, $350 to $450. Anything past that is X-Large, $550 and up. You can tap your items into the truck on our homepage and watch the range change. The crew confirms the real number in person.",
      },
      {
        heading: 'Ten minutes of prep that helps',
        body: "You don't have to drag anything outside. Leave the heavy stuff where it is. What helps most is a clear path to the door, a spot out front for the truck, and pets in another room. If some things are staying, put a strip of painter's tape on every piece that goes. Check couch cushions, dresser drawers and coat pockets too, since that's where keys, cash and old photos like to hide.",
      },
      {
        heading: 'Where your stuff ends up',
        body: "Things that still work get looked at for donation first. After that we recycle what we can, and the rest gets properly disposed of. You can help by keeping the good items apart from the trash. A clean lamp sitting next to the pile has a better shot at a second home than one buried under wet cardboard. Keep hardware with the furniture it belongs to, in a taped sandwich bag.",
      },
    ],
    faqs: [
      {
        q: 'Do I have to be there when you come?',
        a: "For pickup inside the house, yes, or have another adult there who knows what's going. If everything is already outside, ask for curbside pickup and you don't need to be home.",
      },
      {
        q: 'Can you come today?',
        a: 'Sometimes. It depends on what else is on the truck that day, so call to ask about today. For any other day, pick a date and a 2-hour arrival window online and the crew will confirm by text.',
      },
      {
        q: "What won't you take?",
        a: "We can't take hazardous waste. That means paint, chemicals, pesticides, propane, motor oil, asbestos and similar. Your city's household hazardous waste program is the place to start for those.",
      },
      {
        q: 'What if I add something once you get here?',
        a: "Just point it out before we load. If it takes up more of the truck, the price may move up, and we'll tell you the new number first.",
      },
    ],
  },
  {
    slug: 'appliance-removal',
    related: ['junk-removal', 'garage-attic-cleanouts'],
    name: 'Appliance removal',
    blurb: 'Fridges, washers, dryers and stoves.',
    title: 'Appliance Removal in Tempe, AZ | Haul Monitors',
    description:
      'Old fridge, washer, dryer or stove in the way? We carry it out and lift it onto the truck. See prices, what to unplug first and how to prep each one.',
    heading: 'Appliance removal in Tempe',
    intro:
      "A dead fridge weighs a lot and has no good handles. Our truck has a liftgate, so once it's out the door it rides up instead of getting muscled over the tailgate.",
    takes: [
      'Refrigerators and garage fridges',
      'Chest and upright freezers',
      'Washers and dryers',
      'Stoves, ranges and wall ovens that are already out of the wall',
      'Dishwashers that are already disconnected',
      'Microwaves and small kitchen appliances',
      'Window air conditioners',
      'Drained water heaters',
    ],
    sections: [
      {
        heading: 'Get each appliance ready',
        body: "For a fridge or freezer, take out the food, unplug it the day before and prop the door open so it can defrost. Put a towel down for the drip. For a washer, shut both water valves, take off the hoses and let them empty into a bucket. An electric dryer just needs to be unplugged. If your stove or dryer runs on gas, have a plumber or appliance tech disconnect and cap the line before pickup day. Please don't guess on that one.",
      },
      {
        heading: 'What it usually costs',
        body: "One fridge on its own is typically a Small load, $100 to $125. So is a washer and dryer pair. A fridge, washer and dryer together move up to a Medium, $175 to $275. That's often what's left behind after a kitchen or laundry room upgrade. If there's room left in your size, it's a good time to add the broken microwave and the boxes the new ones came in.",
      },
      {
        heading: 'Why fridges need extra care',
        body: "Fridges, freezers and window air conditioners usually still have refrigerant inside when they're thrown out. Under EPA rules, the last stop in the disposal chain, such as a landfill or a scrap metal recycler, has to make sure that refrigerant is recovered before final disposal. So leave the cooling lines alone and don't cut anything off the back. If a repair tech has already removed the refrigerant, keep the paperwork and show it to the crew.",
      },
    ],
    faqs: [
      {
        q: 'Will you unhook my old appliance?',
        a: "Plan on having it disconnected before we arrive. That goes double for gas lines and anything wired straight into the wall. If you're stuck on something simple like a washer hose, mention it when you book.",
      },
      {
        q: 'My new fridge comes Thursday. How do I time this?',
        a: "Book us for the day before or that morning, and move your cold food to a cooler. If the delivery could slip, wait until the store gives you a firm time, then pick your 2-hour window with us.",
      },
      {
        q: 'Does it matter if it still works?',
        a: "Tell us if it does. We donate usable items first, so a working washer is worth pointing out. Leave the shelves, knobs and manual with it.",
      },
      {
        q: 'The fridge is wider than the doorway. Now what?',
        a: "Measure the fridge and the tightest door on the way out, then put both numbers in your request. Sometimes taking the fridge doors or handles off gives you the inch you need. It helps us to know before we show up.",
      },
    ],
  },
  {
    slug: 'garage-attic-cleanouts',
    related: ['storage-unit-cleanout', 'appliance-removal'],
    name: 'Garage and attic cleanouts',
    blurb: 'Get the parking spot back.',
    title: 'Garage Cleanout in Tempe, AZ | Haul Monitors',
    description:
      'Garage and attic cleanouts in Tempe and the East Valley. How to sort it in a morning, what the heat ruins, what to set aside, and what each load costs.',
    heading: 'Garage and attic cleanouts in the East Valley',
    intro:
      "If the car lives in the driveway because the garage is full, this is the page for you. You decide what stays, and we carry the rest.",
    takes: [
      'Old shelving, cabinets and workbenches',
      'Bikes, treadmills and weight sets',
      'Holiday decorations and fake trees',
      'Storage bins, with or without lids',
      'Lawn mowers and yard tools, drained of fuel',
      'Leftover lumber, doors and trim',
      'Camping gear, coolers and kiddie pools',
      'Garage fridges and freezers',
      'Boxes and old furniture from the attic',
    ],
    sections: [
      {
        heading: 'Sort it by zones',
        body: "Start at the garage door and work toward the back wall. Mark three spots on the driveway with chalk: keep, go and not sure. Set a timer for 20 minutes per section so you don't lose an hour to one box of cables. When you're done, look at the not sure pile one more time and move what you can. Then slide everything that's leaving to one side of the garage. You don't have to bag it or carry it to the street.",
      },
      {
        heading: 'What Arizona heat does to stored stuff',
        body: "Garages and attics here cook all summer. Foam cushions crumble, plastic bins crack, rubber seals dry out and candles melt into the box. Open a few bins before you decide to keep the whole stack. Photos, records and important papers should come inside the house. If you're going up in the attic from May through September, do it at sunrise, bring water and step only on the joists or solid flooring. Wear gloves too, because spiders and scorpions like dark boxes.",
      },
      {
        heading: 'The shelf of cans and jugs',
        body: "Almost every garage has one. Paint, stain, pool chemicals, weed killer, motor oil, car batteries and propane tanks can't go on our truck, because we don't take hazardous waste. Keep them in their original containers, don't mix them, and look up your city's household hazardous waste program for drop-off or pickup details. Moving that shelf out of the way before we come makes it clear what's staying.",
      },
    ],
    faqs: [
      {
        q: 'How big a load is a two-car garage?',
        a: "It depends how full it is. A corner with a dresser, a desk and ten boxes is about a Medium, $175 to $275. A garage you can barely walk through is often a Large or X-Large, and may take more than one trip. Send photos from the door and from the back wall so we can plan.",
      },
      {
        q: 'Can you get things down from the attic?',
        a: "Tell us how you get up there. A pull-down ladder and a floor are very different from a small ceiling hatch over bare joists. Add a photo of the opening and a rough list of what's up there, and we'll tell you what we can do.",
      },
      {
        q: 'Do I need to sort everything before you arrive?',
        a: "Sorting first makes the visit quicker, but a clear yes or no works too. Stand with us and point. Just pull out anything you love ahead of time so it doesn't get swept up with the rest.",
      },
    ],
  },
  {
    slug: 'curbside-junk-pickup',
    related: ['junk-removal', 'appliance-removal'],
    name: 'Curbside pickup',
    blurb: 'Leave it out front. We grab it.',
    title: 'Curbside Junk Pickup in Tempe, AZ | Haul Monitors',
    description:
      "We text to confirm, you set it out that day. We pick up furniture, mattresses and bags at the curb around Tempe, and you don't need to be home.",
    heading: 'Curbside junk pickup in Tempe',
    intro:
      "Send your request and wait for our text. Once your day is confirmed, set everything out that morning and go to work. Nobody has to let us in.",
    takes: [
      'Couches and chairs',
      'Mattresses and box springs',
      'Tables, desks and bookcases',
      'Washers, dryers and stoves',
      'Tied trash bags',
      'Taped boxes',
      'Bundled branches and bagged clippings',
      'Kids\' play sets, taken apart',
    ],
    sections: [
      {
        heading: 'Where to put the pile',
        body: "Wait until we've confirmed your day before you set anything out. The edge of your own driveway is best. Keep it all in one group, a few feet from parked cars. Leave the sidewalk open for strollers and wheelchairs, and stay clear of mailboxes, hydrants, water meters and your trash cans on collection day. If you live in an apartment or an HOA, ask the office where items can sit and for how long. Some only allow it on the day of pickup.",
      },
      {
        heading: 'Make it clear what goes',
        body: "Take a photo of the finished pile and send it with your request. That way we can match what we see to what you meant. Tape a note that says \"Haul Monitors\" on the biggest item. Keep anything you want, like a bike or planter, well away from it. Tie bags shut and pack loose bits in a box, since one windy afternoon can spread a pile down the whole block. In monsoon season, wait until the morning of pickup to set out a mattress or couch.",
      },
      {
        heading: 'Check your city pickup too',
        body: "Many Valley cities have their own bulk trash program for residents. If your things can wait for that date and they're on the city's list, it may be the cheaper way to go. Call us when the date is too far off, when you're renting and moving out this week, or when you can't get the items to the street on your own. We can come inside for those.",
      },
    ],
    faqs: [
      {
        q: 'How do I find out the price if I am not home?',
        a: "Start with the range on our homepage and send photos of the pile. The crew confirms the price when they see it in person, so give us a cell number you'll answer during your 2-hour window.",
      },
      {
        q: 'Can I leave a fridge at the curb?',
        a: "It's safer to keep it inside until we get there, because a child can climb in and get stuck. If it has to go out ahead of time, take the doors off first and set them beside it.",
      },
      {
        q: 'What does one couch or mattress cost?',
        a: "Either one is usually a Small load, $100 to $125. If you've got a few bags or boxes to go with a mattress, they may still fit in that same size.",
      },
      {
        q: 'Someone took part of my pile. Is that a problem?',
        a: "Usually no. Call so we know what's left. A smaller pile can mean a smaller load size, and the crew goes by what's actually there.",
      },
    ],
  },
  {
    slug: 'estate-cleanouts',
    related: ['garage-attic-cleanouts', 'packing-unpacking'],
    name: 'Estate cleanouts',
    blurb: 'Handled with care, at your pace.',
    title: 'Estate Cleanouts in Tempe, AZ | Haul Monitors',
    description:
      "Clearing a parent's or loved one's home in Tempe or nearby? We work at your pace, room by room. What to look for first, who to ask, and what it costs.",
    heading: 'Estate cleanouts in Tempe, with care',
    intro:
      "Going through a loved one's home is hard, and there's usually a lot of it. We'll take the heavy part, and we'll go as slowly as you need.",
    takes: [
      'Bedroom, living room and dining sets',
      'Mattresses and bedding',
      'Clothing, linens and shoes',
      'Dishes, cookware and pantry items',
      'Books, magazines and shelving',
      'Refrigerators, washers and dryers',
      'Walkers, shower chairs and similar equipment',
      'Patio, shed and garage contents',
    ],
    sections: [
      {
        heading: 'Before anything leaves the house',
        body: "Make sure the person in charge of the estate has said it's okay to clear the home. If there's a lawyer involved, a quick call to them can save trouble later. Then let close family walk through and choose what they'd like to keep. Colored stickers work well, one color for each person. When people live far away, a slow phone video of each room helps them take part. If an estate sale or appraisal is planned, do that first and have us come after.",
      },
      {
        heading: 'Small things worth looking for',
        body: "Papers and keepsakes turn up in odd places. Check inside books, coat pockets, purses, freezer boxes, coffee cans and the backs of drawers. Look for the will, property deeds, vehicle titles, military discharge papers, life insurance policies, tax returns, safe deposit keys and family photos. Keep one box by the door for anything you can't decide on. If we come across papers, pictures or jewelry while we work, we'll set them in front of you.",
      },
      {
        heading: 'Taking it a room at a time',
        body: "You don't have to finish in one day. Some families begin with a room that holds fewer memories, like the laundry or a guest bath, and leave the bedroom for last. You can book one load now and another when you're ready. A single furnished bedroom is often a Medium, $175 to $275. A full house usually means an X-Large load, $550 and up, or several loads. The crew will look at it with you and confirm the price before loading.",
      },
    ],
    faqs: [
      {
        q: "I live out of state. Can this still work?",
        a: "Yes, if someone you trust can open the door and speak for you about what goes. Send us photos and a list of what must stay. It's best to keep your phone close during the arrival window so we can check with you.",
      },
      {
        q: 'Will usable things be donated?',
        a: "We donate usable items first, then recycle, and properly dispose of what's left. If your family has a certain charity in mind, it may be best to set those pieces aside and arrange that gift yourselves.",
      },
      {
        q: 'What should we do with medicine and cleaning products?',
        a: "Please keep both out of the load. Many pharmacies and police stations accept old medicine, so call one nearby and ask. For paint, chemicals and other hazardous waste, contact the city's household hazardous waste program. We can't take those.",
      },
      {
        q: 'The house has to be empty by a closing date. How early should we book?',
        a: "As early as you can, and aim for at least a week before closing. That leaves room for a second visit, a final cleaning and anything that turns up late. Put the date in your request so we can plan around it.",
      },
    ],
  },
  {
    slug: 'commercial-junk-removal',
    related: ['appliance-removal', 'storage-unit-cleanout'],
    name: 'Commercial junk removal',
    blurb: 'Offices, retail and construction debris.',
    title: 'Commercial Junk Removal in Tempe | Haul Monitors',
    description:
      'Office furniture, copiers, store fixtures and remodel debris hauled in Tempe and Phoenix. Load sizes, building access tips and what to wipe first.',
    heading: 'Commercial junk removal in Tempe and Phoenix',
    intro:
      "Moving offices, closing a shop or finishing a remodel leaves a pile that won't fit in the dumpster out back. We'll load it and get it off your floor.",
    takes: [
      'Desks, chairs and cubicle panels',
      'Copiers and large printers',
      'Filing cabinets, emptied',
      'Computers, monitors and cables',
      'Store shelving, racks and displays',
      'Conference tables and break room furniture',
      'Break room fridges and microwaves',
      'Drywall, lumber, trim and flooring from a remodel',
      'Pallets and flattened cardboard',
    ],
    sections: [
      {
        heading: 'Sort out building access first',
        body: "Call your property manager before you book. Ask about loading dock hours, freight elevator reservations, where a truck can park, and whether the building has rules or paperwork for outside vendors. Call us with the answers before you book, so we can tell you honestly whether we're a fit. Give us the name and cell number of one person on site who can say what goes. If customers will be around, pick a window before you open or during your slowest part of the day.",
      },
      {
        heading: 'Clear the data and the drawers',
        body: "Computers can hold years of files, and many office copiers have a hard drive inside as well. Have your IT person wipe or pull those drives before we come. If a copier is leased, check with the leasing company, because it may not be yours to toss. Empty the filing cabinets and send private records to a shredding service. Full cabinets are heavy, and we don't want your payroll files on an open truck.",
      },
      {
        heading: 'Sizing an office or job site load',
        body: "Four desks fill about a Medium, $175 to $275. Six desks are closer to a Large, $350 to $450. A whole suite is usually X-Large, $550 and up, and could take more than one trip. Take desks apart if you can and stack the tops together, since flat pieces use less floor. For remodel debris, tell us what it's made of. Tile, concrete and dirt get heavy fast, so ask us about those before you count on a pickup.",
      },
    ],
    faqs: [
      {
        q: 'Can you take construction debris?',
        a: "Yes to things like drywall, lumber, doors, trim and flooring. We can't take asbestos, solvents, adhesives or other hazardous waste. In an older building, have suspect tile, insulation or ceiling texture tested before anyone tears it out. Businesses should ask their city or county which disposal rules apply, since household programs are often only for residents.",
      },
      {
        q: 'Our lease ends Friday. What should we do now?',
        a: "Walk the space today and tag everything that's leaving. Send photos of each room and the date you hand back the keys. If you need us right away, call to ask about today, since same-day pickup is sometimes possible.",
      },
      {
        q: 'Do we need to move everything to one spot?',
        a: "No, tagged items can stay where they are. Staging it all near the dock or back door does make for a shorter visit, which helps if your elevator slot is only an hour.",
      },
    ],
  },
  {
    slug: 'hoarding-cleanouts',
    related: ['estate-cleanouts', 'garage-attic-cleanouts'],
    name: 'Hoarding cleanouts',
    blurb: 'Discreet and judgment-free.',
    title: 'Hoarding Cleanout Help in Tempe | Haul Monitors',
    description:
      'Private, patient help clearing a very full home in Tempe or the East Valley. Start with one room, keep the final say, and go at a pace that feels okay.',
    heading: 'Hoarding cleanouts in Tempe, without judgment',
    intro:
      "If your home has gotten too full, you're not the only one, and you don't need to explain it to us. You choose where we start and what goes.",
    takes: [
      'Bagged clothing and linens',
      'Newspapers, mail and magazines you have checked',
      'Boxes and plastic bins',
      'Broken or extra furniture',
      'Mattresses and bedding',
      'Appliances that no longer work',
      'Kitchen items and expired packaged food',
      'Yard and patio items',
    ],
    sections: [
      {
        heading: 'Start with one small area',
        body: "Pick a spot you can finish, like the path from the front door to the bathroom or the space around the bed. Clear walkways, exits and the area near the stove and water heater before anything else, since those matter most for safety. Then stop and rest. A first visit can be a few bags and a chair. Seven full trash bags are about a Small load, $100 to $125. You can book again when you feel ready, and it's fine if that takes a while.",
      },
      {
        heading: 'You have the final say',
        body: "Before we begin, tell us the rules for the day. Maybe nothing leaves until you've seen it. Maybe one closet stays shut. Set up a keep box for money, medicine, keys, photos, papers and anything with meaning to you. If something goes in the wrong pile, say so and we'll put it back. Once the truck leaves we can't promise to get an item back, so take the time you need while it's still here.",
      },
      {
        heading: 'If you are helping someone you love',
        body: "Please talk with them before you call us. Clearing a home while the person is away can cause real hurt, and it often makes it harder for them to accept help later. Ask what bothers them most about the space and begin there. Let them make the choices, even slow ones. A counselor or doctor who knows about hoarding can be a big support before and after. Our part is the lifting and hauling, and we'll follow their lead.",
      },
    ],
    faqs: [
      {
        q: 'Will the neighbors know?',
        a: "They may see a white truck out front, as they would for any pickup. We won't discuss your home with them. The truck bed has open sides, so use dark bags or closed boxes for anything you'd like kept out of view.",
      },
      {
        q: 'Do I need to clean up before you come?',
        a: "No. If you can, open a path to the first room and put pets somewhere safe. If you can't, tell us that and we'll talk it through.",
      },
      {
        q: 'Is there anything you cannot take?',
        a: "We can't take hazardous waste, including paint, chemicals and propane. Your city's household hazardous waste program can help with those. If there are needles, mold, pests, or human or animal waste, please tell us ahead of time. Some homes need a cleanup company set up for that work first, and we'd rather be honest with you early.",
      },
      {
        q: 'How do I get a price without a lot of people seeing my home?',
        a: "A few photos of one room are enough to start, or you can call and describe it. The crew confirms the price in person before loading. If you only want one person to come to the door first, ask for that.",
      },
    ],
  },
  {
    slug: 'packing-unpacking',
    related: ['junk-removal', 'storage-unit-cleanout'],
    name: 'Packing and unpacking',
    blurb: 'Extra hands for moving day.',
    title: 'Packing & Unpacking Help in Tempe | Haul Monitors',
    description:
      'Extra hands to box up your place or unpack the new one in Tempe and the East Valley. Room order, box tips, a first-night bag and what to haul away.',
    heading: 'Packing and unpacking help in Tempe',
    intro:
      "Packing always takes longer than you think, and the kitchen takes longest. We can help fill the boxes, empty them at the new place and haul off what you don't want to move.",
    takes: [
      'Kitchens, including dishes, pots and pantry shelves',
      'Closets, clothing and linens',
      'Books, toys and games',
      'Garage and patio odds and ends',
      'Home office gear and cords',
      'Lamps, pictures and mirrors, wrapped',
      'Furniture you decide to leave behind',
      'Empty boxes and packing paper after you unpack',
    ],
    sections: [
      {
        heading: 'Pack in this order',
        body: "Begin with what you use least. Two weeks out, do holiday bins, books and guest rooms. One week out, do closets, decor and most of the kitchen, and leave out a pan, plates and a coffee mug each. Save the bathroom and bedding for the last night. Put books and canned food in small boxes and pillows in big ones. Stand plates on edge with paper between them. Write the room and the main contents on two sides of every box so you can read it in a stack.",
      },
      {
        heading: 'Pack less by hauling first',
        body: "Go room by room and pull out what isn't worth moving before the first box gets taped. A wobbly desk, the spare mattress and that box you never opened from the last move all cost time to carry twice. Once you've picked them out, we can take them away. A mattress and a box or two is usually a Small load, $100 to $125. A mattress, a dresser and a desk come to about a Medium, $175 to $275.",
      },
      {
        heading: 'The first night at the new place',
        body: "Keep one bag with you that never goes in a stack. Put in medicine, chargers, toilet paper, soap, a change of clothes, a box cutter, pet food and your lease or closing papers. At the new house, make the beds first, then the bathroom, then the kitchen. In summer, keep candles, medicine and electronics out of a parked car, and get the air conditioning running before you start on boxes.",
      },
    ],
    faqs: [
      {
        q: 'How is packing help priced?',
        a: "The prices on our site are for hauling, based on truck space. For packing or unpacking, tell us how many rooms you have and what's done so far, and we'll give you a price for that job before you commit.",
      },
      {
        q: 'Do I need to buy boxes?',
        a: "Plan on having boxes, tape, paper and a marker ready, and ask us when you book if you're short. Liquor stores and neighborhood groups often have sturdy boxes for free.",
      },
      {
        q: 'What should I pack myself?',
        a: "Jewelry, cash, passports, medicine, private papers and anything you couldn't replace. Pack those before we come and keep them with you on moving day.",
      },
      {
        q: 'Can you take the empty boxes when I am done?',
        a: "Yes. Flatten them and stack them by the door, and keep the paper in one bag. Clean, dry cardboard is easier to recycle, so keep it out of the rain and away from food scraps.",
      },
    ],
  },
  {
    slug: 'storage-unit-cleanout',
    related: ['junk-removal', 'packing-unpacking'],
    name: 'Storage unit cleanouts',
    blurb: 'Emptied, so you can stop paying for it.',
    title: 'Storage Unit Cleanout in Tempe, AZ | Haul Monitors',
    description:
      'Empty your storage unit in Tempe, Mesa or Chandler before the next bill. Move-out steps, gate and lock tips, and which load size fits common units.',
    heading: 'Storage unit cleanouts in the East Valley',
    intro:
      "Every month that unit sits full, you pay for it again. Meet us at the gate, show us what goes, and we'll load the truck.",
    takes: [
      'Couches, tables and chairs',
      'Mattresses and bed frames',
      'Boxes, totes and trash bags',
      'Dressers and wardrobes',
      'Washers, dryers and fridges',
      'Office furniture and filing cabinets',
      'Exercise equipment',
      'Metal shelves and leftover pallets',
    ],
    sections: [
      {
        heading: 'Call the storage office before you book',
        body: "Ask four things: how much notice they need, what day the next bill hits, whether they give back money for a partial month, and what counts as empty. Many places want the unit swept and your lock removed before they close the account. Then pick a pickup day a few days ahead of the bill, so there's time to fix a problem. After the unit is empty, get the move-out in writing and check that autopay is off.",
      },
      {
        heading: 'How much truck a unit fills',
        body: "A small 5 by 5 closet with 15 or 20 boxes is around a Medium, $175 to $275. A 5 by 10 with a couch, a mattress, two dressers and some boxes is often a Large, $350 to $450. A packed 10 by 10 or bigger is usually X-Large, $550 and up, and may need more than one load. Units are often stacked to the ceiling, so take one photo from the door and one with your arm held up high.",
      },
      {
        heading: 'What to bring that day',
        body: "Bring the key, plus bolt cutters if the lock has been baking in the sun for years. Put your gate code, unit number and building letter in your request so we can find you. Bring water, a flashlight and your own car for the things you're keeping. Open the boxes marked misc before they go, because that's where papers and photos tend to be. Don't plan on using the facility's dumpster. Most don't allow it, and some charge for it.",
      },
    ],
    faqs: [
      {
        q: 'Do I have to meet you there?',
        a: "Plan on it. You or someone you choose will need to open the gate and the unit, and point out what goes. If that's not possible, call and we'll see if there's another way.",
      },
      {
        q: 'My unit is upstairs. Does that matter?',
        a: "Tell us when you book. Let us know if there's an elevator, if carts are available, and how far the unit is from where a truck can park. Check the gate hours too, so your 2-hour window falls inside them.",
      },
      {
        q: 'Can I keep some of it?',
        a: "Of course. Pull your keepers into the hallway or your car first, or mark them with bright tape. If it's a tight unit, we can bring things out and you can choose as they come.",
      },
      {
        q: 'I found paint and a propane tank in there. Can they go?',
        a: "Not with us. We can't take hazardous waste. Don't leave them behind either, since the facility may charge you. Your home city's household hazardous waste program can tell you where to bring them.",
      },
    ],
  },
];
