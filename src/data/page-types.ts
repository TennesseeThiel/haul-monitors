export type Faq = { q: string; a: string };

export type ServicePage = {
  slug: string;
  /** Short name used in links, e.g. "Appliance removal" */
  name: string;
  /** Shown under the name in the homepage list. One short sentence. */
  blurb: string;
  /** Page <title>, under 60 characters, ends with "| Haul Monitors" */
  title: string;
  /** Meta description, 120 to 155 characters */
  description: string;
  /** H1, under 9 words, includes the service and "Tempe" or "East Valley" */
  heading: string;
  /** One or two sentences under the H1 */
  intro: string;
  /** 6 to 10 concrete things we take for this service */
  takes: string[];
  /** 2 or 3 sections of real, specific help */
  sections: { heading: string; body: string }[];
  /** 3 or 4 questions a customer would really ask */
  faqs: Faq[];
  /** Two other services this customer may need instead */
  related: [string, string];
};

export type CityPage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  /** What the city itself will pick up, from its official website */
  cityPickup: { summary: string; points: string[]; sourceName: string; sourceUrl: string; moreSources?: { name: string; url: string }[]; /** Empty when nobody has read the official page. */ checked: string };
  /** When hiring a hauler makes more sense than the city program */
  whenToCall: string;
  faqs: Faq[];
};
