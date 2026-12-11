"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

export default function HowItWorks() {
    const ref = useRef<HTMLElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) {
                setInView(true);
                io.disconnect();
            }
        }, { threshold: 0.1 }); // mobile par section lamba hota hai, isliye kam threshold
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const fade = `transition duration-700 ease-out motion-reduce:transition-none ${
        inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
    }`;

    return (
        <section id="how" ref={ref} className="bg-slate-50 px-4 py-14 sm:py-24">
            <div className="mx-auto max-w-6xl">
                <p className={`flex items-center gap-3 text-sm font-semibold text-ink/80 ${fade}`}>
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                    {site.howItWorks.eyebrow}
                </p>
                <h2 className={`head mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl ${fade}`} style={{ transitionDelay: "100ms" }}>
                    {site.howItWorks.title}
                </h2>

                <ol className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
                    {site.howItWorks.steps.map(({ title, text, icon }, i) => (
                        <li key={title} className={fade} style={{ transitionDelay: `${250 + i * 120}ms` }}>
                            <div className="h-full rounded-2xl bg-white p-5 shadow-sm sm:p-6">
                                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d={icon} />
                                    </svg>
                                </span>
                                <h3 className="head mt-4 text-lg font-extrabold text-ink sm:mt-5">{title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{text}</p>
                                <span aria-hidden="true" className="mt-5 block h-0.5 w-12 rounded-full bg-orange-400" />
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}