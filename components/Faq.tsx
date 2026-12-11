"use client";

import { useState } from "react";
import { site } from "@/data/site";

export default function Faq() {
    const f = site.faqSection;
    const [open, setOpen] = useState<number | null>(0);

    return (
        <section id="faq" className="bg-white px-4 py-14 sm:py-24">
            <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                {/* Left */}
                <div>
                    <p className="flex items-center gap-3 text-sm font-semibold text-ink/80">
                        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                        {f.eyebrow}
                    </p>
                    <h2 className="head mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{f.title}</h2>
                    <p className="mt-4 text-base text-slate-600 sm:text-lg">{f.text}</p>

                    <div className="mt-8 rounded-2xl bg-slate-50 p-5 sm:p-6">
                        <p className="head text-lg font-extrabold text-ink">{f.help.title}</p>
                        <p className="mt-1 text-sm text-slate-600">{f.help.text}</p>
                        <a href={`tel:${site.phoneHref}`} className="mt-4 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/90">
                            Call {site.phone}
                        </a>
                    </div>
                </div>

                {/* Accordion */}
                <ul className="divide-y divide-slate-200 border-y border-slate-200">
                    {site.faqs.map(([q, a], i) => {
                        const isOpen = open === i;
                        return (
                            <li key={q}>
                                <h3>
                                    <button
                                        type="button"
                                        id={`faq-q-${i}`}
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-a-${i}`}
                                        onClick={() => setOpen(isOpen ? null : i)}
                                        className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:gap-6"
                                    >
                                        <span className="text-base font-semibold text-ink sm:text-lg">{q}</span>
                                        <span aria-hidden="true" className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition ${isOpen ? "rotate-45 border-orange-400 bg-orange-400 text-white" : "border-slate-300 text-ink"}`}>
                                            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                                <path d="M8 3v10M3 8h10" />
                                            </svg>
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={`faq-a-${i}`}
                                    role="region"
                                    aria-labelledby={`faq-q-${i}`}
                                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="max-w-xl pb-5 pr-2 text-sm leading-relaxed text-slate-600 sm:pr-12 sm:text-base">{a}</p>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}