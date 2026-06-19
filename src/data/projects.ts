export type Project = {
  slug: string;
  title: string;
  category: string[];
  year: string;
  cover: string;
  images: string[];
  description: string;
};

const cdn = "https://paleturquoise-ant-927868.hostingersite.com";

const names: [string, string, string[]][] = [
  ["prink", "Prink", ["Food & Beverages"]],
  ["banana-health", "Banana Health", ["Logo & Branding"]],
  ["cars-daily", "Cars Daily", ["Logo & Branding"]],
  ["sat", "SAT", ["Logo & Branding"]],
  ["data-vidhya", "Data Vidhya", ["Logo & Branding", "Website"]],
  ["Kanakhaus", "Kanakhaus", ["Logo & Branding"]],
  ["msc", "MSC", ["Logo & Branding"]],
  ["athlete-world", "Athlete World", ["Logo & Branding"]],
  ["outfindr", "Outfindr", ["Logo & Branding", "Tech"]],
  ["crew", "Crew", ["Logo & Branding"]],
  ["jea", "JEA", ["Logo & Branding", "Presentation Deck"]],
  ["swing-saga", "Swing Saga", ["Logo & Branding", "Packaging", "Brand Collaterals"]],
  ["hillfield", "Hillfield", ["Logo & Branding"]],
  ["lumino", "Lumino", ["Logo & Branding", "Tech"]],
  ["skin-bae", "Skin Bae", ["Logo & Branding", "Packaging Design"]],
  ["evara", "Evara", ["Logo & Branding", "Packaging Design"]],
  ["jaur", "Jaur", ["Logo & Branding", "Packaging Design"]],
  ["suryadhara", "Suryadhara", ["Logo & Branding", "Manufacturing & Industrial"]],
  ["balance-story", "The Balance Story", ["Logo & Branding", "Packaging Design"]],
  ["shyamoli", "Shyamoli", ["Logo & Branding", "Interior Design"]],
  ["bite-more", "Bite More", ["Logo & Branding", "Store Front Design"]],
  ["bee-baby", "Bee Baby", ["Logo & Branding", "Packaging Design"]],
  ["beyond-snack", "Beyond Snack", ["Packaging Design", "Custom Artwork"]],
  ["un-fltrd", "Un:fltrd", ["Logo & Branding", "Packaging Design"]],
];

export const projects: Project[] = names.map(([slug, title, category], index) => ({
  slug,
  title,
  category,
  year: index < 6 ? "2025" : "2024",
  cover: `${cdn}/work/${slug}/cover.png`,
  images: [1, 2, 3, 4].map((n) => `${cdn}/work/${slug}/img${n}.png`),
  description:
    "A focused identity system shaped through strategy, visual language, packaging and digital storytelling for a brand built to be remembered.",
}));

export const featuredProjects = [
  {
    title: "Prink",
    href: "/work/prink",
    image: `${cdn}/new-col/prink1.webp`,
    year: "2025",
    tags: ["Health and Wellness", "Brand and Packaging"],
  },
  {
    title: "Cars Daily",
    href: "/work/cars-daily",
    image: `${cdn}/new-col/000.png`,
    year: "2025",
    tags: ["Transportation", "Brand and Packaging"],
  },
  {
    title: "Un:fltrd",
    href: "/work/un-fltrd",
    image: `${cdn}/new-col/44.png`,
    year: "2025",
    tags: ["Beauty", "Branding"],
  },
  {
    title: "The Balance Story",
    href: "/work/balance-story",
    image: `${cdn}/new-col/22.png`,
    year: "2025",
    tags: ["Health and Wellness", "Branding"],
  },
  {
    title: "Athlete World",
    href: "/work/athlete-world",
    image: `${cdn}/new-col/4.png`,
    year: "2025",
    tags: ["Sports", "Branding"],
  },
];
