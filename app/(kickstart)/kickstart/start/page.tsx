import type { Metadata } from "next";
import { StartDeck } from "@/components/kickstart/start-deck";

export const metadata: Metadata = { title: "Get set up" };

export default function StartPage() {
  return <StartDeck />;
}
