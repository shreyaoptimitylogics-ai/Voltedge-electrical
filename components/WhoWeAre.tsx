"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

export default function WhoWeAre() {
    const ref = useRef<HTMLElement>(null);
    const [inView, setInView] = useState(false);
    const w = site.whoWeAre;

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setInView(true); io.disconnect(); }
        }, { threshold: 0.05 }); // mobile par section lamba hota hai
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const reveal = `transition-all duration-700 ease-out motion-reduce:transition-none ${inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`;
    const delay = (ms: number) => ({ transitionDelay: `${ms}ms` });

    return (
        <section ref={ref} className="bg-slate-100 px-4 py-14 sm:py-24 lg:pt-48">
            <div className="relative mx-auto max-w-6xl rounded-3xl bg-white px-5 py-10 shadow-sm sm:px-12 sm:py-14 lg:px-16 lg:py-20">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
                    <span className="absolute -right-24 -top-24 h-72 w-72 rotate-[35deg] rounded-[3rem] bg-ink/[0.04]" />
                    <span className="absolute -bottom-28 -left-20 h-64 w-96 -rotate-[20deg] rounded-[3rem] bg-ink/[0.05]" />
                    <span className="absolute -bottom-24 -right-16 h-72 w-56 rotate-[25deg] rounded-[3rem] bg-ink/[0.04]" />
                </div>

                <div className="relative grid items-center gap-10 lg:grid-cols-2">
                    <div className="min-w-0">
                        <p className={`flex items-center gap-3 text-sm font-medium text-ink/70 sm:text-base ${reveal}`}>
                            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange-400" />
                            {w.eyebrow}
                            <span aria-hidden="true" className={`h-px bg-orange-400 transition-[width] delay-300 duration-1000 ease-out motion-reduce:transition-none ${inView ? "w-20 sm:w-40" : "w-0"}`} />
                        </p>

                        <h2 className={`head mt-5 max-w-lg text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:mt-6 sm:text-5xl sm:leading-[1.1] ${reveal}`} style={delay(120)}>
                            {site.name} {w.title}
                        </h2>

                        <p className={`mt-5 max-w-md text-base leading-relaxed text-slate-600 sm:mt-6 sm:text-lg ${reveal}`} style={delay(240)}>{w.text}</p>

                        <div className={reveal} style={delay(360)}>
                            <Link href={w.cta.href} className="group mt-8 inline-flex items-center gap-3 rounded-full border-2 border-ink px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                                {w.cta.label}
                                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Link>
                        </div>
                    </div>

                    <div className="relative mx-auto aspect-[4/5] w-full max-w-sm sm:max-w-lg lg:aspect-auto lg:max-w-none lg:self-stretch">
                        <div className="absolute inset-x-0 bottom-0 h-full lg:h-[calc(100%+40rem)]">
                            <Image src={w.image} alt={w.imageAlt} fill sizes="(min-width: 1024px) 560px, 100vw"
                                   className={`object-contain object-bottom mix-blend-multiply [mask-image:linear-gradient(to_bottom,#000_90%,transparent)] transition-[transform,opacity] duration-1000 ease-out motion-reduce:transition-none ${inView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`} />
                        </div>
                    </div>
                </div>

                <ul className="relative mt-10 grid gap-5 sm:mt-16 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ink/20">
                    {w.features.map((f, i) => (
                        <li key={f.label} className={`flex items-center gap-3 sm:justify-center sm:px-2 ${reveal}`} style={delay(800 + i * 120)}>
                            <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-8 w-8 shrink-0 sm:h-9 sm:w-9 ${f.accent ? "fill-orange-400 text-orange-400" : "text-ink"}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                <path d={f.icon} />
                            </svg>
                            <span className="text-base font-medium text-ink lg:text-lg">{f.label}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}