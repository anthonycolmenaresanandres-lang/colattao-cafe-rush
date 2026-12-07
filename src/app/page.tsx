import type { Metadata } from "next";
import FallExperience from "@/components/FallExperience";

export const metadata: Metadata = {
  title: { absolute: "Play Winter Rush | Colattao Coffee House" },
  description: "Play Colattao Winter Rush: catch The Nutcracker, Classic Peppermint Mocha, Gingerbread Matcha and Amaretto Cappuccino. Come in from the cold in Virginia Beach.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Winter Rush — Colattao Coffee House",
    description: "Four winter drinks. One cozy challenge. Catch the seasonal specials at Colattao Coffee House, Virginia Beach.",
    url: "/",
  },
};

export default function Page() {
  return <FallExperience />;
}
