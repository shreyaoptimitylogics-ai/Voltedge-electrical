"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import Section from "@/components/Section";

const FALLBACK = "Planned and carried out by our team, with the area left clean and tidy.";

// Saaf, professional layout: har job ka card, jisme photo, naam aur description hamesha dikhte hain.
// Neeche client ke liye seedha next step (callout / call).
export default function Gallery() {
    // har job: [photo, naam, chhota description]
    const items = site.images.gallery as unknown as readonly (readonly [string, string, string?])[];
    const list = useRef<HTMLUListElement>(null);
    const [seen, setSeen] = useState(false);

    // scroll karke list aati hai to cards halke se upar uthte hain
    useEffect(() => {
        const el = list.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setSeen(true); io.disconnect(); }
        }, { threshold: 0.1 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <Section id="gallery" tone="soft" eyebrow="Our work" title="Recent jobs">
            <p className="-mt-2 mb-8 max-w-2xl text-base text-slate-600 sm:text-lg">
                A look at the kind of work we take on, from neat cable runs to full switchboard upgrades.
            </p>

            <ul ref={list} className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {items.map(([src, alt, desc], i) => (
                    <li key={`${alt}-${i}`}
                        style={{ transitionDelay: `${(i % 3) * 90}ms` }}
                        className={`transition duration-700 ease-out motion-reduce:transition-none ${seen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}>
                        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none">
                            <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                                <Image src={src} alt={`${alt} (illustrative image)`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                       className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />
                                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] text-white backdrop-blur">Illustrative image</span>
                            </div>

                            <div className="flex flex-1 flex-col p-5 sm:p-6">
                                <h3 className="head text-lg font-semibold leading-snug text-ink sm:text-xl">{alt}</h3>
                                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">{desc ?? FALLBACK}</p>
                            </div>
                        </article>
                    </li>
                ))}
            </ul>

            {/* client ke liye agla kadam */}
            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-ink p-6 text-white sm:mt-14 sm:flex-row sm:items-center sm:p-8">
                <div>
                    <p className="head text-xl font-semibold sm:text-2xl">Have a similar job in mind?</p>
                    <p className="mt-1 max-w-lg text-sm text-slate-200 sm:text-base">Tell us what you need and we will get back to you with a clear quote.</p>
                </div>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                    <Link href="/areas-contact#contact" className="btn btn-yellow !px-6 !py-3 text-center text-sm">Request a callout</Link>
                    <a href={`tel:${site.phoneHref}`} className="btn btn-line bg-white/10 !px-6 !py-3 text-center text-sm">Call {site.phone}</a>
                </div>
            </div>
        </Section>
    );
}