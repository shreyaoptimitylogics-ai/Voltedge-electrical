import type { Metadata } from "next";
import { site } from "@/data/site";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import Hours from "@/components/Hours";
import Areas from "@/components/Areas";
import Checklist from "@/components/Checklist";

export const metadata: Metadata = { title: "Areas and contact" };

export default function AreasContact() {
    return (
        <>

                <Areas/>

            <Checklist />

            <Section id="hours" eyebrow="Hours" title="Opening hours"><Hours /></Section>


        </>
    );
}