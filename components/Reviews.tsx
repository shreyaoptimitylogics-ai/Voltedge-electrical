"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { site } from "@/data/site";
import Section from "@/components/Section";

const DELAY = 7000; // har review itni der (ms) dikhta hai

// site.reviews dono tarah ka chalta hai:
//   "review text"
//   { text: "...", name: "R. Sharma", job: "Switchboard upgrade", image: "/images/x.webp" }
type Review = string | { text: string; name?: string; job?: string; image?: string };

const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").replace(/\W/g, "").slice(0, 2).toUpperCase();

// Idea: "stories" jaisa card. Left mein photo, right mein badi quote. Upar progress segments,
// neeche author aur arrows. Apne aap badalta hai; mouse/focus par ruk jata hai.
export default function Reviews() {
    const raw = site.reviews as readonly Review[];
    const gallery = site.images.gallery as unknown as readonly (readonly string[])[];

    const reviews = raw.map((r, i) => {
        const o = typeof r === "string" ? { text: r } : r;
        return {
            text: o.text,
            name: (o as { name?: string }).name,
            job: (o as { job?: string }).job,
            // photo na ho to gallery ki job photo (koi insaan ka chehra nahi)
            image: (o as { image?: string }).image ?? gallery[i % gallery.length]?.[0],
        };
    });

    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [manual, setManual] = useState(false);
    const n = reviews.length;

    useEffect(() => {
        if (paused || manual || n < 2) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const t = setTimeout(() => setActive((a) => (a + 1) % n), DELAY);
        return () => clearTimeout(t);
    }, [active, paused, manual, n]);

    const pick = (i: number) => { setActive((i + n) % n); setManual(true); };
    const pad = (x: number) => String(x).padStart(2, "0");
    const r = reviews[active];

    return (
        <Section id="reviews" eyebrow="Reviews" title="What customers say">
            <style>{`
        @keyframes q-in { from { opacity: 0; transform: translateY(16px); } }
        @keyframes bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .q-in { animation: q-in .6s cubic-bezier(.2,.8,.2,1) both; }
        .bar { transform-origin: left; animation: bar ${DELAY}ms linear forwards; }
        .paused .bar { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .q-in { animation: none; } .bar { animation: none; transform: scaleX(1); } }
      `}</style>

            <div className={`grid overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-2xl md:grid-cols-[0.85fr_1.15fr] ${paused ? "paused" : ""}`}
                 onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
                 onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>

                {/* left: photo (review badalne par crossfade) */}
                <div className="relative min-h-[15rem] bg-ink sm:min-h-[20rem] md:min-h-[28rem]">
                    {reviews.map((x, i) => x.image && (
                        <Image key={i} src={x.image} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" aria-hidden="true"
                               className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${i === active ? "opacity-100" : "opacity-0"}`} />
                    ))}
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
                    <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur">Illustrative image</span>
                </div>

                {/* right: quote */}
                <div className="flex flex-col p-6 sm:p-10">
                    {/* progress segments: stories jaisa */}
                    {n > 1 && (
                        <div className="mb-8 flex gap-2" role="group" aria-label="Choose a review">
                            {reviews.map((_, i) => (
                                <button key={i} type="button" onClick={() => pick(i)} aria-label={`Review ${i + 1} of ${n}`} aria-current={i === active}
                                        className="group -my-3 flex-1 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                                    <span className="relative block h-1 overflow-hidden rounded-full bg-ink/15">
                                        {i < active || (i === active && manual) ? (
                                            <span className="absolute inset-0 bg-ink" />
                                        ) : i === active ? (
                                            <span key={active} className="bar absolute inset-0 bg-volt" />
                                        ) : null}
                                    </span>
                                </button>
                            ))}
                        </div>
                    )}

                    <div role="region" aria-live="off" aria-label="Customer review" className="flex-1">
                        <svg aria-hidden="true" viewBox="0 0 48 48" className="h-10 w-10 text-volt/60"><path fill="currentColor" d="M10 30c0-9 5-15 13-17v5c-4 1.5-6 4-6.4 7H23v14H10V30zm17 0c0-9 5-15 13-17v5c-4 1.5-6 4-6.4 7H40v14H27V30z" /></svg>
                        <blockquote
                            key={active}
                            className="q-in head mt-5 text-balance text-base font-normal leading-relaxed text-slate-700 sm:text-2xl sm:leading-[1.3]"
                        >
                            {r.text}
                        </blockquote>
                    </div>

                    <div key={`by-${active}`} className="q-in mt-8 flex items-center justify-between gap-4 border-t border-ink/10 pt-5" style={{ animationDelay: "120ms" }}>
                        <div className="flex items-center gap-3">
                            <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-volt">
                                {r.name ? initials(r.name) : "“"}
                            </span>
                            <p className="leading-tight">
                                <span className="block font-medium text-slate-800">{r.name}</span>
                                {r.job && <span className="block text-sm text-slate-600">{r.job}</span>}
                            </p>
                        </div>

                        {n > 1 && (
                            <div className="flex gap-2">
                                {/* Previous Review */}
                                <button
                                    type="button"
                                    onClick={() => pick(active - 1)}
                                    aria-label="Previous review"
                                    className="grid h-11 w-11 place-items-center cursor-pointer rounded-full border border-ink/20 text-ink transition hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M19 12H5" />
                                        <path d="m12 19-7-7 7-7" />
                                    </svg>
                                </button>

                                {/* Next Review */}
                                <button
                                    type="button"
                                    onClick={() => pick(active + 1)}
                                    aria-label="Next review"
                                    className="grid h-11 w-11 place-items-center rounded-full cursor-pointer bg-ink text-white transition hover:bg-ink/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M5 12h14" />
                                        <path d="m12 5 7 7-7 7" />
                                    </svg>
                                </button>
                            </div>

                        )}
                    </div>
                </div>
            </div>

            {/* ye reviews asli customers ke nahi hain, isliye ye line rehni chahiye. Asli reviews aane par hata dena. */}
            <p className="mt-6 text-xs text-slate-600">Illustrative reviews for this demo, not from real customers.</p>
        </Section>
    );
}