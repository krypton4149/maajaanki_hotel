import type { Metadata } from "next";
import { BookConciergeExperience } from "./BookConciergeExperience";

export const metadata: Metadata = {
  title: "Book | Maa Jaanki Hotel & Marriage Home",
  description:
    "Reserve rooms or plan celebrations through our concierge WhatsApp booking experience.",
};

export default function BookPage() {
  return <BookConciergeExperience />;
}
