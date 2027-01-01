// Websites we've built. Only list sites that are live.
// Copy is drawn from each site's own content; keep claims to what the site actually shows.
// Images are 1440×900 captures of each site's header and hero (public/sites/). Recapture when a site changes.

import type { StaticImageData } from "next/image";
import myMerch from "@/public/sites/my-merch.jpg";
import pureFlexSpace from "@/public/sites/pure-flex-space.jpg";
import carpool from "@/public/sites/carpool.jpg";
import loveLiftedMe from "@/public/sites/love-lifted-me.jpg";
import fightplane from "@/public/sites/fightplane.jpg";
import cosmicSundae from "@/public/sites/cosmic-sundae.jpg";
import russellHenley from "@/public/sites/russell-henley.jpg";
import skyops from "@/public/sites/skyops.jpg";
import sewardsRoofing from "@/public/sites/sewards-roofing.jpg";
import hickmanLawns from "@/public/sites/hickman-lawns.jpg";
import zanobia from "@/public/sites/zanobia.jpg";
import calebRoy from "@/public/sites/caleb-roy.jpg";

export type Site = {
  slug: string;
  name: string;
  domain: string;
  /** Short line: what kind of site it is, and where if it's local. */
  kind: string;
  description: string;
  image: StaticImageData;
  alt: string;
};

export const sites: Site[] = [
  {
    slug: "my-merch",
    name: "My-Merch",
    domain: "my-merch.com",
    kind: "Custom apparel · Carthage, MO",
    description:
      "A local print shop's storefront: print styles with price breaks up front, a design-it-yourself flow, and free delivery around Southwest Missouri.",
    image: myMerch,
    alt: "My-Merch home page: “My-Merch? Your Merch” over a rack of shirts, with Design & Quote, Free Quote and Shop Styles buttons",
  },
  {
    slug: "pure-flex-space",
    name: "Pure Flex Space",
    domain: "pureflexspace.com",
    kind: "Contractor flex space · Carl Junction, MO",
    description:
      "Drive-up units for contractors who’ve outgrown the driveway. The facility, straight pricing and a same-day path from call to keys.",
    image: pureFlexSpace,
    alt: "Pure Flex Space home page: “Your shop, yard & storage. One gate code.” with a move-in special and a Check Availability button",
  },
  {
    slug: "carpool",
    name: "Carpool",
    domain: "carpool.workpool.app",
    kind: "Product site · Browser extension",
    description:
      "The home for our Carpool extension, with an interactive walkthrough of Marketplace with and without it, and a cost-per-mile calculator.",
    image: carpool,
    alt: "Carpool home page: “Buying a used car can be a minefield” beside a mock Marketplace listing grid",
  },
  {
    slug: "love-lifted-me",
    name: "Love Lifted Me",
    domain: "loveliftedme.online",
    kind: "Nonprofit · Uganda",
    description:
      "A home for orphans in Bulenga, Uganda. Urgent needs up top, monthly giving tiers, and a sponsor page for each child.",
    image: loveLiftedMe,
    alt: "Love Lifted Me home page: an Urgent Need notice with a Give Now button over a photo of the children",
  },
  {
    slug: "fightplane",
    name: "FightPlane",
    domain: "fightplane.com",
    kind: "Tabletop RPG marketplace",
    description:
      "Battlemaps for virtual tabletops, filtered by setting, era, biome, structure, grid size, and whether walls and lighting come set up.",
    image: fightplane,
    alt: "FightPlane home page: “Battlemaps, filtered the way you actually search for them.” over a dark campfire scene",
  },
  {
    slug: "cosmic-sundae",
    name: "Cosmic Sundae",
    domain: "cosmicsundae.com",
    kind: "Online shop · Vintage & collectibles",
    description:
      "A nostalgia shop for Sanrio, Care Bears, Lisa Frank, Barbie and Pokémon finds, with new arrivals up front and free shipping in the US.",
    image: cosmicSundae,
    alt: "Cosmic Sundae home page: a pink Lisa Frank banner with a Gotta Have It! button above New Arrivals",
  },
  {
    slug: "russell-henley",
    name: "Russell Henley",
    domain: "russellhenleycomedy.com",
    kind: "Stand-up comedian · Joplin, MO",
    description:
      "A home base for a working comic: the next show up front, a show archive, a merch shop, and a form to book him as a host or stand-up.",
    image: russellHenley,
    alt: "Russell Henley home page: his name in tall letters and “Fantastic father, terrible comedian” from Russell’s wife, beside a portrait of him at a retro computer",
  },
  {
    slug: "skyops",
    name: "SkyOps",
    domain: "chemtrail.store",
    kind: "Parody storefront",
    description:
      "A deadpan shop for an “aerial influence” company: cloud-seeding compounds at $18,399, a reports desk, and a button to schedule your deployment.",
    image: skyops,
    alt: "SkyOps home page: “Control the Heavens. Control the Earth.” with a jet leaving a trail across a blue sky",
  },
  {
    slug: "sewards-roofing",
    name: "Seward’s Roofing & Gutters",
    domain: "sewardsroofing.com",
    kind: "Roofing & gutters · Four States",
    description:
      "Roof repair, storm damage and complete reroofing, plus gutter cleaning, installation and repair, with past work, reviews and a free estimate form.",
    image: sewardsRoofing,
    alt: "Seward’s Roofing & Gutters home page: the company logo over a shingled roof and leaf-filled gutter, “for all your roofing and gutter needs”",
  },
  {
    slug: "hickman-lawns",
    name: "Hickman Lawn & Landscape",
    domain: "hickmanlawns.com",
    kind: "Lawn & landscaping · Joplin area",
    description:
      "Lawn care, landscape installs, irrigation and snow removal for Webb City, Oronogo, Carthage, Carl Junction and Joplin, with a quote form.",
    image: hickmanLawns,
    alt: "Hickman Lawn & Landscape home page: the company name over a freshly edged lawn and landscape bed",
  },
  {
    slug: "zanobia",
    name: "Zanobia Halal Meats & Grocery",
    domain: "zanobiahalalmeats.com",
    kind: "Halal market · Joplin, MO",
    description:
      "A neighborhood market for halal meats, spices and groceries from the Middle East and South Asia, with a look at what’s in store, a photo gallery and directions.",
    image: zanobia,
    alt: "Zanobia home page: “Fresh halal meats. Flavors of home.” beside lamb chops on a wooden board, with Explore Products and Get Directions buttons",
  },
  {
    slug: "caleb-roy",
    name: "Caleb Roy",
    domain: "calebroy.com",
    kind: "Personal portfolio",
    description:
      "A personal portfolio: web development, Excel, voicework, graphic design and creative writing on one page, plus a shop.",
    image: calebRoy,
    alt: "calebroy.com home page: “Caleb Roy.” in large type beside a tilted card with a childhood photo in pixel sunglasses and a music player",
  },
];
