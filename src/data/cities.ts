import type { CityPage } from './page-types';

/**
 * City rules come from each city's official website.
 * Tempe and Gilbert: their websites refused automated reading in December 2026, so those two
 * entries state no city rules and `checked` is empty. Open the sourceUrl in a browser, add the
 * real rules, then set `checked`. Don't show a "checked" line while it's empty.
 */
export const cities: CityPage[] = [
  {
    slug: 'tempe',
    name: 'Tempe',
    title: 'Tempe Junk Removal or City Bulk Trash? | Haul Monitors',
    description:
      "Two brothers from Tempe who haul couches, fridges and full garages. See your price range, and check the city's bulk trash page before you pay us.",
    heading: 'Tempe junk removal from two Tempe brothers',
    intro:
      "We were born and raised in Tempe, and this is where the truck lives. If the city will take your stuff, start there. If it won't, or you can't wait, we'll come get it.",
    cityPickup: {
      summary:
        "The City of Tempe has its own page for bulk trash and green organics. Dates and rules can change, so go by that page and not by us. Here's what to look up before you drag anything outside.",
      points: [
        'The next collection week for your address, and the earliest day you can set things out.',
        'How big the pile can be, and whether branches need their own pile.',
        'Which appliances the city takes. Ask about fridges and freezers by name.',
        'Where to bring paint, pool chemicals and batteries. We don’t take those.',
        'Who handles bulk trash if you live in an apartment or condo. Your manager may know faster than the city.',
      ],
      sourceName: 'City of Tempe, bulk trash and green organics',
      sourceUrl:
        'https://www.tempe.gov/government/public-works/solid-waste-and-recycling/bulk-uncontained-garbage-and-green-organics',
      checked: '',
    },
    whenToCall:
      "Call us when the timing is off or the lifting is the hard part. Maybe your lease ends Friday. Maybe the couch is upstairs and nobody's around to grab the other end. We carry it out from inside, load it with a liftgate and take it away. If you've got a week to spare and a pile that's already by the curb, check the city's dates first. You might not need us.",
    faqs: [
      {
        q: 'Should I wait for Tempe bulk trash or book you?',
        a: "Look up your collection week on the city's page first. If the date works, the city takes your items and you can move them yourself, wait for it. If one of those is a no, book us.",
      },
      {
        q: 'What does it cost to get rid of one couch?',
        a: 'One couch usually lands in our Small range, $100 to $125. The crew looks at it in person and confirms the price before loading. No hidden fees.',
      },
      {
        q: 'Can you come today?',
        a: "Call to ask about today. We'll tell you straight if there's room. For any other day, pick a 2-hour arrival window online and we'll confirm by text.",
      },
      {
        q: 'Do you pick up from apartments?',
        a: "Yes. Tell us the floor and where we can park. We'll do the carrying, so you don't have to leave anything by the dumpster.",
      },
    ],
  },
  {
    slug: 'mesa',
    name: 'Mesa',
    title: 'Mesa Junk Removal and Bulk Pickup | Haul Monitors',
    description:
      'Mesa picks up bulk items from $31 a load if you get them to the curb. See what the city takes, what it leaves behind, and what we charge to haul it.',
    heading: 'Mesa junk removal, and the $31 option',
    intro:
      "Mesa will haul a load of furniture from your curb for a lot less than we will. The catch is that you do the carrying. Here's how to tell which one fits your job.",
    cityPickup: {
      summary:
        'Bulk pickup in Mesa is a paid service you schedule. For Mesa trash customers it starts at $31 a load, and a load is about 4 by 8 by 4 feet. Appliances go through a separate city program.',
      points: [
        'You can book up to 4 loads per pickup. Call 480-644-6789.',
        'Set items at the end of your driveway after 6 p.m. the night before, and no later than 6 a.m. on pickup day.',
        'Furniture, mattresses, TVs, toilets, exercise machines and bagged yard debris are on the yes list.',
        'Cabinets, tile, drywall, concrete, doors, liquids and tires are on the no list. Bundles and single items over 60 pounds may be turned down.',
        "If your things aren't out when the crew arrives, or the load has items they don't take, there's a $31 trip charge.",
        'Appliance pickup is $19 each for Mesa customers, plus $11 if it has refrigerant. It has to be empty and at the curb, and fridge doors have to come off.',
        "Mesa residents can bring paint, chemicals and batteries to the city's Household Hazardous Materials Facility at no extra cost. Check the hours and bring proof you live in Mesa.",
      ],
      sourceName: 'City of Mesa, Bulk Item Pick-up',
      sourceUrl: 'https://www.mesaaz.gov/Utilities/Trash-Recycling/Bulk-Item-Pick-up',
      moreSources: [{ name: 'Appliances', url: 'https://www.mesaaz.gov/Utilities/Trash-Recycling/Appliance-Recycling' }, { name: 'Hazardous materials', url: 'https://www.mesaaz.gov/Utilities/Trash-Recycling/Resident-Programs/Household-Hazardous-Materials' }],
      checked: 'December 2026',
    },
    whenToCall:
      "If your old washer is already in the driveway, use the city. We can't beat $19. We start to make sense when the washer is still in the laundry room, when you've got furniture and appliances together, or when the item is too heavy for the city's limit. We come inside, carry everything out and take it in one visit. You don't have to split it between two programs or get anything to the curb.",
    faqs: [
      {
        q: 'Is the city cheaper than Haul Monitors?',
        a: 'For a small curbside load, yes. Mesa starts at $31 and our Small range is $100 to $125. With us, the difference pays for people who come in, lift it and load it.',
      },
      {
        q: 'Will Mesa take my couch and my old fridge together?',
        a: "They're two separate requests. The couch goes through bulk pickup and the fridge goes through appliance recycling. We can take both on the same trip.",
      },
      {
        q: 'My HOA handles our trash. Can I still use the city?',
        a: 'Mesa says people in HOA or multi-unit communities may need to go through their property manager. Ask them first. You can book us either way.',
      },
    ],
  },
  {
    slug: 'gilbert',
    name: 'Gilbert',
    title: 'Gilbert, AZ Junk Removal | Haul Monitors',
    description:
      "Before you pay to clear a garage in Gilbert, check the town's bulk trash dates. If they don't work, we'll carry it out and haul it, from $100.",
    heading: 'Junk removal for Gilbert homes and garages',
    intro:
      "Clearing a garage is a lot of lifting. The town runs a bulk trash program that may cover part of it. We can take the rest, or the whole thing if you'd like it done in one go.",
    cityPickup: {
      summary:
        "Gilbert posts its bulk trash rules and schedule on the town website. Please read them there, since we don't want to give you an old date or fee. A few things are worth checking.",
      points: [
        'Your next bulk week, and whether you need to call ahead to get on the list.',
        'What an appliance pickup costs, and how to ask for one.',
        "What the town won't take from the curb. Look for remodeling scraps and tires.",
        'The fee for a pickup outside your normal week, if you need one.',
        'Where to take old paint, pool chemicals and car fluids. Those need a hazardous waste drop-off, and we can’t take them.',
      ],
      sourceName: 'Town of Gilbert, Bulk Trash',
      sourceUrl: 'https://www.gilbertaz.gov/departments/public-works/solid-waste/bulk-trash',
      checked: '',
    },
    whenToCall:
      "Call us when the pile is mixed and it's all still inside. Say it's shelves, boxes, a dead treadmill and an old mattress. You point at what goes and what stays. We pull it out, load it and leave the floor clear. If you only have a few things and your bulk week is close, let the town take them and keep your money.",
    faqs: [
      {
        q: 'How much is a full garage cleanout?',
        a: 'It depends on how much floor space it fills in the truck. A few big pieces often fall in Medium, $175 to $275. A packed garage can be Large, $350 to $450, or X-Large, $550 and up. We confirm the number in person.',
      },
      {
        q: 'Do I need to sort everything before you get here?',
        a: 'No. Just know what you want to keep. It helps to put a sticker on those things or move them to one side. We load the rest.',
      },
      {
        q: 'What happens to the stuff that still works?',
        a: 'We donate usable items first and recycle second. Whatever is left gets properly disposed of.',
      },
      {
        q: 'Are you a Gilbert company?',
        a: "We're based in Tempe, where we grew up. Gilbert is one of the seven cities we serve.",
      },
    ],
  },
  {
    slug: 'chandler',
    name: 'Chandler',
    title: 'Chandler Junk Removal & Free City Pickup | Haul Monitors',
    description:
      "Chandler gives trash customers four free bulk pickups or drop-offs a year. Here's how to use them, what they leave out, and when to call a hauler.",
    heading: 'Chandler junk removal: use your free pickups first',
    intro:
      "If you pay the city for trash service, you may have free bulk pickups you haven't touched. Use those before you spend money with us. Then call us for the things they won't take.",
    cityPickup: {
      summary:
        "City trash customers get four free turns per calendar year. A turn is either a curbside bulk pickup or a trash drop-off at the city's collection center, in any mix you like.",
      points: [
        'Book by calling 480-782-3510 or using the online form. The form needs 7 to 14 days of notice.',
        'Keep the pile within 4 feet wide, 4 feet high and 16 feet long. The city says that’s about two pickup truck loads.',
        "Items shouldn't weigh more than 50 pounds each.",
        'Appliances can go in a bulk pickup. Fridges, freezers and anything else with coolant cost $15 each.',
        'Toilets, tires, drywall, tile, flooring, concrete and dirt are not accepted at the curb.',
        'After your four free turns, a bulk pickup is $43.',
        'Free drop-offs cover loads under 400 pounds. Household chemicals and paint are by appointment only.',
      ],
      sourceName: 'City of Chandler, Curbside Bulk Collection',
      sourceUrl: 'https://www.chandleraz.gov/residents/recycling-and-trash/curbside-bulk-collection',
      moreSources: [{ name: 'Collection center', url: 'https://www.chandleraz.gov/residents/recycling-and-trash/recycling-solid-waste-collection-center' }],
      checked: 'December 2026',
    },
    whenToCall:
      "Watch two things with the city program. One is weight. A sleeper sofa or a solid wood dresser can go past 50 pounds fast. The other is time, since the online form needs at least a week. If either one is a problem, or everything is still inside the house, that's a good job for us. We also make sense for renters and anyone else who doesn't pay the city for trash, because curbside bulk is only for city trash customers.",
    faqs: [
      {
        q: 'How do I know if I get the free pickups?',
        a: "Look at your city utility bill. If you're paying Chandler for solid waste service, you can schedule. If you're not sure, the city can tell you at 480-782-3510.",
      },
      {
        q: 'Can you drop my stuff at the Chandler collection center for me?',
        a: "No. The city doesn't allow people doing work for a resident to use it. If you want one of your free drop-offs, you'll need to bring the load yourself, with photo ID and your utility bill.",
      },
      {
        q: 'What would you charge for a bedroom set?',
        a: 'A mattress and two dressers would usually be a Medium load, $175 to $275. We look at it in person and confirm the price before we load.',
      },
    ],
  },
  {
    slug: 'scottsdale',
    name: 'Scottsdale',
    title: 'Scottsdale, AZ Junk Removal | Haul Monitors',
    description:
      'Scottsdale picks up furniture and mattresses every month for city trash customers. See the size limits, the fridge rule, and when to book a hauler.',
    heading: 'Scottsdale junk removal between bulk weeks',
    intro:
      'Scottsdale has one of the easier city programs to use, because brush and bulk comes around every month. If your things can sit until then, let the city have them.',
    cityPickup: {
      summary:
        "Homes that pay for city trash service get monthly brush and bulk collection. You don't book it. You find your area's week on the city schedule and set your pile out in time.",
      points: [
        'Put things out no sooner than 3 days before the Monday of your week. The crew passes once and won’t come back for late piles.',
        'Make two piles, one for green waste and one for everything else, at least 3 feet apart.',
        'Piles should stay within 10 feet long, 6 feet wide and 4 feet tall.',
        'Furniture, mattresses and older tube TVs are fine. Remodeling debris, concrete, dirt and car parts are not.',
        'Appliances are a separate monthly pickup with limited spots. Signups open the third Wednesday of the month.',
        'The city won’t collect a fridge or freezer until a technician has recovered the Freon and the compressor is out. The doors have to come off too.',
        'City trash customers can sign up for free home pickup of household hazardous waste, up to three times a year.',
      ],
      sourceName: 'City of Scottsdale, Brush and Bulk Collection',
      sourceUrl: 'https://www.scottsdaleaz.gov/solid-waste/collection-services/brush-and-bulk-collection',
      moreSources: [{ name: 'Appliances', url: 'https://www.scottsdaleaz.gov/solid-waste/collection-services/boxes-and-appliance-collection' }, { name: 'Hazardous waste', url: 'https://www.scottsdaleaz.gov/solid-waste/collection-services/household-hazardous-waste' }],
      checked: 'December 2026',
    },
    whenToCall:
      "Call us if you just missed your week. The next one is about a month off, and a sofa can't sit out front until then. Old fridges are another good reason, since the city wants work done on them before pickup. We're also handy when your HOA has tighter rules about what can sit outside. We carry items from the house straight to the truck, so nothing waits at the curb.",
    faqs: [
      {
        q: 'When is my brush and bulk week?',
        a: "It depends on which part of the city you live in. The map and dates are on the city's brush and bulk page, and you can also look up your address with the My Services tool on the city website.",
      },
      {
        q: 'I missed bulk week. How soon can you come?',
        a: "Pick a day and a 2-hour arrival window online, and we'll confirm by text. If you need it gone now, call to ask about today.",
      },
      {
        q: 'Do you take what is left after a remodel?',
        a: "Often, yes. Scottsdale won't pick up lumber, drywall, carpet or tile, and says your contractor should haul it. If that didn't happen, call us and tell us what's in the pile so we can say what we can take.",
      },
      {
        q: 'What does a single fridge cost with you?',
        a: 'Usually our Small range, $100 to $125, confirmed in person. We do the lifting, and the truck has a liftgate.',
      },
    ],
  },
  {
    slug: 'paradise-valley',
    name: 'Paradise Valley',
    title: 'Paradise Valley Junk Removal | Haul Monitors',
    description:
      "Paradise Valley doesn't run its own trash pickup, so bulk items depend on your trash company. Here's who to call first, and when we're a better fit.",
    heading: 'Junk removal in Paradise Valley, from inside the house',
    intro:
      "There's no town bulk trash day in Paradise Valley. Trash here is handled by private companies, so your first call for a big item is the one that already empties your bins.",
    cityPickup: {
      summary:
        'The town says it does not provide trash and recycling collection. Residents sign up with a private company from the list on the town website, so what you can set out depends on that company.',
      points: [
        "Call the company on your trash bill. Ask if they take bulk items, what it costs and what they won't accept.",
        'The town limits which days trash companies can collect. East of Tatum and north of Lincoln is Monday and Thursday. West of Tatum and south of Lincoln is Tuesday and Friday.',
        'Trash companies may only work between 6 a.m. and 6 p.m.',
        'Bins can go to the curb the night before. They need to be back in a screened area by the end of collection day.',
        "The town doesn't collect household hazardous waste either. Its website lists places to drop off things like batteries, tires and oil.",
      ],
      sourceName: 'Town of Paradise Valley, Trash and Recycling',
      sourceUrl: 'https://www.paradisevalleyaz.gov/221/Garbage-Recycling',
      moreSources: [{ name: 'Hazardous waste', url: 'https://www.paradisevalleyaz.gov/222/Household-Hazardous-Waste' }],
      checked: 'December 2026',
    },
    whenToCall:
      "If your trash company will grab one chair for a small fee, take the deal. We're a better fit for several rooms, heavy pieces, a guest house, or an estate that needs care and a slower pace. We work from inside the home and do all the carrying. Tell us about gates, long driveways or stairs when you book, so we show up ready.",
    faqs: [
      {
        q: 'Which trash company serves my house?',
        a: 'Homes here can use different companies, so check your bill. If you just moved in, the town website lists the companies you can sign up with and their phone numbers.',
      },
      {
        q: 'Can you clear out a whole estate?',
        a: "Yes. We go at your pace, and you decide what stays. Larger jobs are usually X-Large, $550 and up. We'd want to see it in person before giving you a firm price.",
      },
      {
        q: 'Do I have to move anything outside?',
        a: "No. Leave it where it is and show us what goes. We'll do the lifting.",
      },
    ],
  },
  {
    slug: 'phoenix',
    name: 'Phoenix',
    title: 'Phoenix Junk Removal and Bulk Trash | Haul Monitors',
    description:
      'Phoenix bulk trash is by appointment, four times a year. Learn how to book it, what the city leaves behind, and when a hauler is worth the money.',
    heading: 'Phoenix junk removal, and how city bulk trash works',
    intro:
      "Phoenix used to be on a set bulk trash calendar. Now you book your own date. It's a good deal if you plan ahead, and we're here for the times you couldn't.",
    cityPickup: {
      summary:
        'Bulk trash is by appointment only, and each household gets four collections a year. Book on the city website or call 602-262-6251. The city says most areas have openings within a couple of weeks.',
      points: [
        'Book at least 3 business days ahead, and do it before you put anything outside.',
        'Items can go out up to 7 days before your date. Any earlier breaks a city ordinance.',
        'Keep it to a single pile of 10 cubic yards or less, out by 5:30 a.m. on your day.',
        "You can't book on Halloween, Thanksgiving, Christmas or New Year's Day, or in the 7 days after each one.",
        'Fridges, freezers, air conditioners, mirrors, window glass, concrete and dirt are left out of bulk trash.',
        'Large appliances have their own curbside pickup. It’s $30 for up to five, or $25 each for ones with refrigerant, like a fridge. Fridge and freezer doors, shelves and latches have to come off before it goes outside.',
        'City trash customers can book one free home pickup of household hazardous waste per calendar year.',
      ],
      sourceName: 'City of Phoenix, Bulk Trash',
      sourceUrl:
        'https://www.phoenix.gov/administration/departments/publicworks/residential-trash-recycling/bulk-trash-pickup.html',
      moreSources: [{ name: 'Appliances', url: 'https://www.phoenix.gov/administration/departments/publicworks/residential-trash-recycling/residential-recycling/appliance-recycling.html' }, { name: 'Hazardous waste', url: 'https://www.phoenix.gov/administration/departments/publicworks/residential-trash-recycling/household-hazardous-waste-collection.html' }],
      checked: 'December 2026',
    },
    whenToCall:
      "Think about us around the holidays, when the city's calendar has gaps, or when you've used all four appointments. We're also useful when you're moving out and the closing date won't budge. Then there's the plain old lifting. The city needs the pile at the curb, and we'll come into the house for it. For one empty fridge with the doors already off, the city's $25 pickup is the better buy.",
    faqs: [
      {
        q: 'Can my neighbor and I share one bulk trash pile?',
        a: "The city says no. Each household needs its own appointment and its own pile. Some neighborhoods do have a community date, so check the list on the city's bulk trash page.",
      },
      {
        q: 'What if I need it gone before the next city opening?',
        a: "Request a day and a 2-hour window on our site and we'll confirm by text. If it has to be today, call and ask. We'll tell you if we can make it.",
      },
      {
        q: 'How much is a truckload?',
        a: 'Our prices go by how much truck floor you fill. Small is $100 to $125, Medium is $175 to $275, Large is $350 to $450, and X-Large is $550 and up. The crew confirms it in person.',
      },
      {
        q: 'Do you take paint or pool chemicals?',
        a: "No. Phoenix has a free home pickup for that if you're a city trash customer. Book it through the city's household hazardous waste page.",
      },
    ],
  },
];
