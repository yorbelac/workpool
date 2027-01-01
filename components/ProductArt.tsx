import Image from "next/image";
import type { Product } from "@/lib/products";
import chemixMix from "@/public/products/chemix-mix.png";
import carpoolMarketplace from "@/public/products/carpool-marketplace.png";
import myMerchDesigner from "@/public/products/my-merch-designer.png";
import ripyoutubePopup from "@/public/products/ripyoutube-popup.png";
import shiftsWeek from "@/public/products/shifts-week.png";
import tzolkinWheel from "@/public/products/tzolkin-wheel.png";

// Real product visuals: each image is captured from the product itself (its live
// site or app), not redrawn in Workpool's palette. Recapture when a product's UI changes.

const art = {
  chemix: {
    src: chemixMix,
    alt: "Chemix mixing checklist for a 300 gallon tank: five products in order, a leftover credit, and the water to add",
    className: "w-full max-w-[21rem] shadow-2xl shadow-black/30 rounded-2xl dark:ring-1 dark:ring-white/10",
  },
  carpool: {
    src: carpoolMarketplace,
    alt: "Carpool on Facebook Marketplace: each listing tagged with its rank, cost per mile left and grade, beside the Carpool ranked list",
    className: "w-full max-w-xl shadow-2xl shadow-black/30 rounded-xl dark:ring-1 dark:ring-white/10",
  },
  "my-merch": {
    src: myMerchDesigner,
    alt: "My-Merch Project Designer: artwork placed on a t-shirt, sizes entered, and a priced quote",
    className: "w-full max-w-xl shadow-xl shadow-black/15 rounded-xl ring-1 ring-black/10 dark:ring-white/10",
  },
  tzolkin: {
    src: tzolkinWheel,
    alt: "Tzolkin home page: a wheel of day signs, tones and months turned to today, beside a date box and what the day means",
    className: "w-full max-w-xl shadow-2xl shadow-black/30 rounded-xl dark:ring-1 dark:ring-white/10",
  },
  ripyoutube: {
    src: ripyoutubePopup,
    alt: "ripyoutube popup: Big Buck Bunny ready to save as an MP4 video at 1080p, with a Download button",
    className: "w-full max-w-[21rem] shadow-xl shadow-black/15 rounded-2xl ring-1 ring-black/10 dark:ring-white/10",
  },
  shifts: {
    src: shiftsWeek,
    alt: "Workpool Shifts example schedule: barista, line cook and server shifts from Thursday to Saturday, each with the name of the person who claimed it, and one still open",
    className: "w-full max-w-xl shadow-xl shadow-black/15 rounded-xl ring-1 ring-black/10 dark:ring-white/10",
  },
} satisfies Record<Product["slug"], { src: typeof shiftsWeek; alt: string; className: string }>;

export function ProductArt({ slug }: { slug: Product["slug"] }) {
  const { src, alt, className } = art[slug];
  return (
    <Image
      src={src}
      alt={alt}
      className={`h-auto ${className}`}
      sizes="(min-width: 1024px) 560px, 90vw"
    />
  );
}
