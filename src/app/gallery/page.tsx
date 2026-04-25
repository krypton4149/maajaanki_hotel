import type { Metadata } from "next";
import { GalleryPlanEventCta } from "./GalleryPlanEventCta";
import { GallerySectionIntro } from "./GallerySectionIntro";

export const metadata: Metadata = {
  title: "Gallery | Maa Jaanki Hotel & Marriage Home",
  description:
    "A visual journey through Maa Jaanki — rooms, banquet hall, décor, and dining.",
};

export default function GalleryPage() {
  return (
    <>
      <GallerySectionIntro />
      <GalleryPlanEventCta />
    </>
  );
}
