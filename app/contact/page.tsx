import type { Metadata } from "next";
import { site } from "@/data/site";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
    title: `Contact | ${site.name}`,
    description: `Get in touch with ${site.name}: phone, email, address and opening hours.`,
};

export default function ContactPage() {
    return <Contact />;
}