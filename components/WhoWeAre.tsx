    "use client";

    import Image from "next/image";
    import Link from "next/link";
    import { useEffect, useRef, useState } from "react";
    import { site } from "@/data/site"; // apna sahi path lagayein

    // Section screen me aate hi ek baar animation chalane ke liye
    function useInView<T extends HTMLElement>() {
        const ref = useRef<T>(null);
        const [inView, setInView] = useState(false);
        useEffect(() => {
            const el = ref.current;
            if (!el) return;
            const io = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setInView(true);
                        io.disconnect();
                    }
                },
                { threshold: 0.25 }
            );
            io.observe(el);
            return () => io.disconnect();
        }, []);
        return { ref, inView };
    }

    export default function WhoWeAre() {
        const { ref, inView } = useInView<HTMLElement>();
        const w = site.whoWeAre;

        // Har element ke liye fade-up + delay
        const reveal = (_delay?: number) =>
            `transition-all duration-700 ease-out motion-reduce:transition-none ${
                inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`;

        return (
            // Extra top space so the head has room above the card on desktop
            <section ref={ref} className="bg-slate-100 px-4 py-16 sm:py-24 lg:pt-48">
                {/* No overflow-hidden here, so the image can leave the card */}
                <div className="relative mx-auto max-w-6xl rounded-3xl bg-white px-6 py-14 shadow-sm sm:px-12 lg:px-16 lg:py-20">
                    {/* Background diagonal shapes: clipped inside their own wrapper */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
                        <span className="absolute -right-24 -top-24 h-72 w-72 rotate-[35deg] rounded-[3rem] bg-ink/[0.04]" />
                        <span className="absolute -bottom-28 -left-20 h-64 w-96 -rotate-[20deg] rounded-[3rem] bg-ink/[0.05]" />
                        <span className="absolute -bottom-24 -right-16 h-72 w-56 rotate-[25deg] rounded-[3rem] bg-ink/[0.04]" />
                    </div>

                    <div className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
                        {/* Left: text */}
                        <div>
                            <p className={`flex items-center gap-3 text-base font-medium text-ink/70 ${reveal(0)}`} style={{ transitionDelay: "0ms" }}>
                                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                                {w.eyebrow}
                                <span
                                    aria-hidden="true"
                                    className={`h-px bg-orange-400 transition-[width] delay-300 duration-1000 ease-out motion-reduce:transition-none ${
                                        inView ? "w-28 sm:w-40" : "w-0"
                                    }`}
                                />
                            </p>

                            <h2 className={`head mt-6 max-w-lg text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl ${reveal(120)}`} style={{ transitionDelay: "120ms" }}>
                                {site.name} {w.title}
                            </h2>

                            <p className={`mt-6 max-w-md text-lg leading-relaxed text-slate-600 ${reveal(240)}`} style={{ transitionDelay: "240ms" }}>
                                {w.text}
                            </p>

                            <div className={reveal(360)} style={{ transitionDelay: "360ms" }}>
                                <Link
                                    href={w.cta.href}
                                    className="group mt-8 inline-flex items-center gap-3 rounded-full border-2 border-ink px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                                >
                                    {w.cta.label}
                                    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </div>
                        </div>

                        {/* Right: image. On desktop it grows 9rem above the column so the head pops out of the card */}
                        <div className="relative mx-auto aspect-[4/5] w-full max-w-lg lg:aspect-auto lg:max-w-none lg:self-stretch">


                            {/* No transform / opacity / clip-path on this box, so mix-blend-multiply can work */}
                            <div className="absolute inset-x-0 bottom-0 h-full lg:h-[calc(100%+40rem)]">
                                <Image
                                    src={w.image}
                                    alt={w.imageAlt}
                                    fill
                                    sizes="(min-width: 1024px) 560px, 100vw"
                                    className={`object-contain object-bottom mix-blend-multiply [mask-image:linear-gradient(to_bottom,#000_90%,transparent)] transition-[transform,opacity] duration-1000 ease-out motion-reduce:transition-none ${
                                        inView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                                    }`}
                                />
                            </div>

                        </div>
                    </div>

                    {/* Bottom: features */}
                    <ul className="relative mt-16 grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ink/20">
                        {w.features.map((f, i) => (
                            <li
                                key={f.label}
                                className={`flex items-center gap-4 sm:justify-center ${reveal(0)}`}
                                style={{ transitionDelay: `${800 + i * 120}ms` }}
                            >
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    className={`h-9 w-9 shrink-0 ${f.accent ? "fill-orange-400 text-orange-400" : "text-ink"}`}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d={f.icon} />
                                </svg>
                                <span className="text-lg font-medium text-ink">{f.label}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Badge float keyframes */}
                <style>{`@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}`}</style>
            </section>
        );
    }