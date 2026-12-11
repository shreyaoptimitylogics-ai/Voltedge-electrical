"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { BookButton } from "@/components/BookingModal";

const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").replace(/\W/g, "");

export default function About() {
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
        }, { threshold: 0.08 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const fade = `transition duration-700 ease-out motion-reduce:transition-none ${
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
    }`;
    const d = (ms: number) => ({ transitionDelay: `${ms}ms` });
    const about = site.about;

    // Last word of the title gets the highlighter effect
    const words = about.title.split(" ");
    const lastWord = words.pop();

    // chhota, halka label (pehle bold + bada tracking tha)
    const label = "text-xs font-semibold uppercase tracking-[0.14em] text-[#9a4b22]";

    return (
        <section id="about" ref={ref} className="bg-white px-4 py-16 sm:py-24">
            <div className="mx-auto max-w-6xl">
                <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                    {/* Left: stays in view while the right side scrolls */}
                    <div className="lg:sticky lg:top-28 lg:self-start">
                        <div className={fade}>
                            <p className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-700">
                                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-volt" />
                                {about.eyebrow}
                            </p>

                            <h2 className="head mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
                                {words.join(" ")}{" "}
                                <span className="relative inline-block">
                                    <span className="relative z-10">{lastWord}</span>
                                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0.5 z-0 h-2.5 bg-volt/35 sm:h-3" />
                                </span>
                            </h2>

                            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">{about.text}</p>

                            <figure className="mt-7 max-w-md border-l-2 border-volt pl-5">
                                <blockquote className="head text-lg font-medium leading-snug text-slate-800">
                                    “{about.quote.text}”
                                </blockquote>
                                <figcaption className="mt-2 text-sm text-slate-500">{about.quote.by}</figcaption>
                            </figure>
                        </div>

                        <div className={`mt-9 ${fade}`} style={d(200)}>
                            <p className="head text-lg font-semibold text-slate-900">{about.cta.title}</p>
                            <p className="mt-1 max-w-md text-slate-600">{about.cta.text}</p>
                            <div className="mt-5 flex flex-wrap gap-3">
                                <BookButton className="rounded-full bg-volt px-6 py-3 text-sm font-semibold cursor-pointer text-slate-900 transition hover:bg-[#f0a06c]" />
                                <a href={`tel:${site.phoneHref}`} className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white">
                                    Call {site.phone}
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right: story and values */}
                    <div className="space-y-14">
                        <div className={fade} style={d(100)}>
                            <p className={label}>Our story</p>
                            <ol className="relative mt-6 space-y-9 border-l border-slate-200 pl-8">
                                <span
                                    aria-hidden="true"
                                    className={`absolute -left-px top-0 h-full w-px origin-top bg-volt transition-transform delay-300 duration-1000 ease-out motion-reduce:transition-none ${inView ? "scale-y-100" : "scale-y-0"}`}
                                />
                                {about.story.map((s, i) => (
                                    <li key={s.label} className="relative">
                                        <span aria-hidden="true" className={`absolute -left-[38px] top-1.5 h-3 w-3 rounded-full ring-4 ring-white ${i === about.story.length - 1 ? "bg-volt" : "bg-slate-300"}`} />
                                        <p className={label}>{s.label}</p>
                                        <h3 className="head mt-1 text-xl font-semibold text-slate-900">{s.title}</h3>
                                        <p className="mt-2 max-w-md leading-relaxed text-slate-600">{s.text}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className={fade} style={d(100)}>
                            <p className={label}>{about.valuesTitle}</p>
                            <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                                {about.values.map((v) => (
                                    <li key={v.title} className="flex gap-4 py-5">
                                        <span aria-hidden="true" className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-volt/40 text-xs font-semibold text-slate-900">✓</span>
                                        <div>
                                            <p className="font-semibold text-slate-900">{v.title}</p>
                                            <p className="mt-1 text-slate-600">{v.text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Team: chhoti photos, 3 ek line mein, beech mein */}
                <div className="mt-16 sm:mt-24">
                    <h3 className={`head text-2xl font-semibold text-slate-900 sm:text-3xl ${fade}`}>{about.teamTitle}</h3>
                    {/* flex: mobile par ek-ek karke, tablet par 2-2, desktop par sab ek line mein */}
                    <ul className="mt-7 flex flex-col items-center gap-6 sm:flex-row sm:flex-wrap sm:items-stretch lg:flex-nowrap lg:gap-5">
                        {about.team.map((m, i) => (
                            <li key={m.name} style={d(100 + i * 120)}
                                className={`${fade} w-full max-w-[18rem] sm:w-[calc(50%-0.75rem)] sm:max-w-none lg:w-auto lg:min-w-0 lg:flex-1`}>
                                <article className="group flex h-full flex-col">
                                    <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-200">
                                        {m.photo ? (
                                            <Image
                                                src={m.photo}
                                                alt={`${m.name}, ${m.role}`}
                                                fill
                                                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 288px"
                                                className="object-cover object-top transition duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <span aria-hidden="true" className="head grid h-full w-full place-items-center text-4xl font-semibold text-slate-400 sm:text-5xl">
                                                {initials(m.name)}
                                            </span>
                                        )}
                                    </div>
                                    <div className="mt-3 flex flex-1 flex-col gap-0.5">
                                        <p className="head text-base font-semibold text-slate-900">{m.name}</p>
                                        <p className="text-sm font-medium text-[#9a4b22]">{m.role}</p>
                                        <p className="text-sm text-slate-600">{m.specialty}</p>
                                    </div>
                                </article>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}