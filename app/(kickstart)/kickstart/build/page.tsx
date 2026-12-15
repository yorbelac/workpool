import type { Metadata } from "next";
import { BuildDeck } from "@/components/kickstart/build-deck";

export const metadata: Metadata = { title: "Start building" };

export default function BuildPage() {
  return <BuildDeck />;
}
