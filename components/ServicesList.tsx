"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site, money } from "@/data/site";
import Section from "@/components/Section";

// Idea: ek taar (wire) neeche tak jata hai. Scroll karte hi taar copper rang se bharta hai
// aur har kaam ka node ek-ek karke "ON" hota jata hai.
export default function ServicesList() {
    const list = useRef<HTMLOListElement>(null);
    const rows = useRef<(HTMLLIElement | null)[]>([]);
    const [progress, setProgress] = useState(0);
    const [lit, setLit] = useState(0);

    useEffect(() => {
        const update = () => {
            const el = list.current;
            if (!el) return;
            const line = window.innerHeight * 0.62; // screen ka is hisse tak taar pahunchta hai
            const r = el.getBoundingClientRect();
            setProgress(Math.min(1, Math.max(0, (line - r.top) / r.height)));
            setLit(rows.current.filter((row) => row && row.getBoundingClientRect().top < line).length);
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    return (
        <Section id="services" eyebrow="Pick the job, see the price range" title="What we fix and fit">
            <div className="relative mt-2">
                {/* taar: peeche halka, upar copper jo scroll ke saath bharta hai */}
                <div aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-0.5 -translate-x-1/2 bg-stone-300 sm:left-5 md:left-1/2" />
                <div aria-hidden="true" className="absolute left-4 top-0 w-0.5 -translate-x-1/2 bg-volt sm:left-5 md:left-1/2"
                     style={{ height: `${progress * 100}%` }} />

                <ol ref={list} className="relative space-y-8 md:space-y-14">
                    {site.services.map((s, i) => {
                        const on = i < lit;
                        const right = i % 2 === 0; // desktop par ek right, ek left
                        return (
                            <li key={s.id} ref={(el) => { rows.current[i] = el; }}
                                className="relative pl-12 sm:pl-16 md:grid md:grid-cols-2 md:gap-24 md:pl-0">
                                {/* node */}
                                <span aria-hidden="true"
                                      className={`absolute left-4 top-0 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border-2 text-xs font-bold transition-all duration-500 motion-reduce:transition-none sm:left-5 sm:h-10 sm:w-10 sm:text-sm md:left-1/2 ${on ? "border-volt bg-volt text-stone-900 ring-4 ring-volt/25" : "border-stone-300 bg-white text-stone-400"}`}>
                                    {String(i + 1).padStart(2, "0")}
                                </span>

                                <div className={`min-w-0 transition-all duration-500 motion-reduce:transition-none ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-50"} ${right ? "md:col-start-2" : "md:col-start-1 md:row-start-1 md:text-right"}`}>
                                    <h3 className="head text-xl font-bold text-stone-900 sm:text-3xl">{s.title}</h3>
                                    <p className="mt-2 max-w-md text-sm text-stone-600 sm:text-base md:inline-block">{s.text}</p>
                                    <div className={`mt-4 flex flex-wrap items-center gap-3 sm:gap-4 ${right ? "" : "md:justify-end"}`}>
                                        <span className="rounded-full bg-[#ead9c4] px-4 py-1.5 text-sm text-stone-900">
                                            From <b className="text-base">{money(s.res[0])}</b>
                                        </span>
                                        <Link href={`/services#${s.id}`}
                                              className="group inline-flex items-center gap-2 text-sm font-semibold text-stone-900 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900">
                                            See details
                                            <span aria-hidden="true" className="inline-flex transition-transform duration-300 group-hover:translate-x-1">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M5 12h14" />
                                                    <path d="m12 5 7 7-7 7" />
                                                </svg>
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>

            <p className="mt-10 text-sm text-stone-600 sm:mt-12">Prices show where each job starts. Your final quote depends on the work involved.</p>
        </Section>
    );
}