import Image from "next/image";
import { site } from "@/data/site";
import { BookButton } from "@/components/BookingModal";

export default function Hero() {
    const checks = [site.trust[1], site.trust[2]];

    return (
        <>
            <section className="relative isolate overflow-hidden bg-ink text-white">
                <style>{`
          @keyframes hero-up { from { opacity: 0; transform: translateY(24px); } }
          @keyframes trace { to { stroke-dashoffset: 0; } }
          @keyframes pulse-node { 50% { opacity: .25; } }
          .hero-in { animation: hero-up .7s cubic-bezier(.2,.8,.2,1) both; }
          .trace { stroke-dasharray: 1600; stroke-dashoffset: 1600; animation: trace 3.2s ease-out .3s forwards; }
          .node { animation: pulse-node 2.4s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) {
            .hero-in, .node { animation: none; }
            .trace { animation: none; stroke-dashoffset: 0; }
          }
        `}</style>

                {/* circuit lines */}
                <svg aria-hidden="true" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice"
                     className="absolute inset-0 -z-10 h-full w-full opacity-30">
                    <g fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stroke-volt">
                        <path className="trace" d="M0 110H240L290 160H560L610 110H940L990 60H1200" />
                        <path className="trace" d="M0 320H180L230 370H420L470 320H700L750 370H1200" style={{ animationDelay: ".6s" }} />
                        <path className="trace" d="M0 540H320L370 490H640L690 540H1010L1060 590H1200" style={{ animationDelay: ".9s" }} />
                    </g>
                    <g className="fill-volt">
                        <circle className="node" cx="290" cy="160" r="5" />
                        <circle className="node" cx="610" cy="110" r="5" style={{ animationDelay: ".6s" }} />
                        <circle className="node" cx="470" cy="320" r="5" style={{ animationDelay: "1.2s" }} />
                        <circle className="node" cx="750" cy="370" r="5" style={{ animationDelay: ".3s" }} />
                        <circle className="node" cx="690" cy="540" r="5" style={{ animationDelay: "1.5s" }} />
                    </g>
                </svg>

                <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-24 pt-14 sm:pb-28 sm:pt-20 lg:min-h-[78svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pl-10 lg:pr-6">
                    {/* text */}
                    <div>
                        <p className="hero-in flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-volt sm:text-sm">
                            <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-volt" />
                            {site.name}
                        </p>

                        <h1 className="head hero-in mt-5 text-balance text-4xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl" style={{ animationDelay: "100ms" }}>
                            {site.proposition}
                        </h1>
                        <p className="hero-in mt-6 max-w-xl text-base text-slate-100 sm:text-lg" style={{ animationDelay: "200ms" }}>{site.subline}</p>

                        <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "300ms" }}>
                            <BookButton className="btn btn-yellow cursor-pointer group !px-7 !py-3.5 text-sm sm:text-base">
                                Book a visit
                                <span aria-hidden="true" className="ml-2 inline-flex transition-transform group-hover:translate-x-1">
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
  </span>
                            </BookButton>
                            <a href={`tel:${site.phoneHref}`} className="btn btn-line bg-white/10 !px-7 !py-3.5 text-sm backdrop-blur sm:text-base">
                                <span aria-hidden="true" className="mr-2">📞</span>Call {site.phone}
                            </a>
                        </div>
                    </div>

                    {/* photo */}
                    <div className="hero-in relative mx-auto w-full max-w-md lg:max-w-none" style={{ animationDelay: "250ms" }}>
                        <div className="relative aspect-[4/3] overflow-hidden [clip-path:polygon(0_10%,10%_0,100%_0,100%_90%,90%_100%,0_100%)] sm:aspect-[5/4] lg:aspect-[4/5]">
                            <Image src={site.images.hero} alt="Electrician working at a switchboard" fill priority
                                   sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
                            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                        </div>

                        <span aria-hidden="true" className="absolute -left-3 top-8 grid h-14 w-14 place-items-center rounded-2xl bg-volt shadow-xl sm:-left-5 sm:h-16 sm:w-16">
                            <svg viewBox="0 0 48 48" className="h-8 w-8 sm:h-9 sm:w-9">
                                <path d="M27 6 12 27h10l-3 15 17-23H26z" className="fill-ink" />
                            </svg>
                        </span>

                        <ul className="absolute -bottom-6 right-2 flex max-w-[85%] flex-col gap-1.5 rounded-2xl bg-white p-4 text-sm font-semibold text-ink shadow-2xl sm:right-0 sm:-bottom-8 sm:p-5">
                            {checks.map((c) => (
                                <li key={c} className="flex items-center gap-2">
                                    <span aria-hidden="true" className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink text-xs text-white">✓</span>
                                    {c}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}