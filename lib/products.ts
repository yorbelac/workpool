// Live Workpool products. Only list things people can use today.
// Copy is drawn from each product's own site; keep claims to what the product actually does.

export type Product = {
  slug: "chemix" | "carpool" | "tabs" | "my-merch" | "tzolkin" | "ripyoutube";
  name: string;
  domain: string;
  href: string;
  audience: string;
  tagline: string;
  description: string;
  cta: string;
  secondary?: { label: string; href: string };
};

/** The packaged extension. To release a new version, run `npm run zip` in the ripyoutube repo and update this path. */
export const ripyoutubeDownload = "/downloads/ripyoutube-0.1.0.zip";

export const products: Product[] = [
  {
    slug: "chemix",
    name: "Chemix",
    domain: "chemix.app",
    href: "https://chemix.app",
    audience: "Lawn & turf treatment companies",
    tagline: "Every tank, mixed exactly right.",
    description:
      "Chemical inventory and spray-tank mix planning. Recipes, tanks, and whatever is already sitting in them go in. An exact, ordered mixing checklist comes out.",
    cta: "Visit chemix.app",
  },
  {
    slug: "carpool",
    name: "Carpool",
    domain: "carpool.workpool.app",
    href: "https://carpool.workpool.app",
    audience: "Used car shoppers",
    tagline: "Used cars are a minefield. Carpool has the map.",
    description:
      "A free Chrome extension that grades and ranks used cars on Facebook Marketplace by what you pay for each mile they have left.",
    cta: "Visit Carpool",
    secondary: {
      label: "Add to Chrome",
      href: "https://chromewebstore.google.com/detail/carpool-used-car-value-ra/gomjmoopmiggcobkkaofmlgdilnbaijc",
    },
  },
  {
    slug: "tabs",
    name: "Tabs",
    domain: "Tabs",
    href: "https://mern-wine-kappa.vercel.app/login",
    audience: "Bars & venues",
    tagline: "Tabs, menu, and the night's numbers in one place.",
    description:
      "Point of sale and back office for bars and venues. Open and close tabs, manage the menu, clock staff in, and see each day's sales broken down by cash, credit, tips, and tax.",
    cta: "Sign in to Tabs",
  },
  {
    slug: "my-merch",
    name: "My-Merch",
    domain: "my-merch.com",
    href: "https://my-merch.com",
    audience: "Custom apparel buyers",
    tagline: "Upload your art. Pick your shirts. See the price.",
    description:
      "A custom apparel storefront and project designer. Upload artwork, place it on shirts, hoodies and more, choose sizes and quantities, and see tiered pricing as you go.",
    cta: "Visit my-merch.com",
    secondary: { label: "Design & Quote", href: "https://my-merch.com/custom" },
  },
  {
    slug: "tzolkin",
    name: "Tzolkin",
    domain: "tzolkin-steel.vercel.app",
    href: "https://tzolkin-steel.vercel.app",
    audience: "Followers of the Maya calendar",
    tagline: "What day is it on the Tzolkin?",
    description:
      "The 260-day Maya calendar as a wheel you can turn. Convert any date, read what its sign and tone mean, and sign in to keep notes on days and the birthdays of people you know.",
    cta: "Open Tzolkin",
  },
  {
    slug: "ripyoutube",
    name: "ripyoutube",
    domain: "workpool.app/ripyoutube",
    href: "/ripyoutube",
    audience: "People who keep their own copies",
    tagline: "Save a YouTube video as video or audio.",
    description:
      "A free Chrome extension that makes the file on your own computer, with the artwork, lyrics, chapters and captions saved inside it when the video has them.",
    cta: "Get ripyoutube",
    secondary: { label: "Download .zip", href: ripyoutubeDownload },
  },
];
