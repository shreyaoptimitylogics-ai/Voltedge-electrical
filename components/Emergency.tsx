import { site } from "@/data/site";

// Left mein badi heading + call button, right mein bina dabbe ki simple numbered list.
// Background plain dark green.
export default function Emergency() {
    return (
        <section id="emergency" className="bg-ink px-4 py-14 text-white sm:py-24">
            <div className="mx-auto max-w-6xl lg:pl-10">
                <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
                    {/* left */}
                    <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-volt sm:text-sm">Safety</p>
                        <h2 className="head mt-4 text-balance text-3xl font-extrabold leading-[1.1] sm:text-6xl lg:text-7xl">
                            Call us if you see this
                        </h2>
                        <p className="mt-5 max-w-sm text-base text-slate-200 sm:mt-6 sm:text-lg">
                            Do not try to fix these yourself. Leave it alone and give us a call.
                        </p>

                        <a
                            href={`tel:${site.phoneHref}`}
                            className="group mt-8 flex items-center justify-center gap-3 rounded-full bg-volt px-5 py-3.5 text-sm font-bold text-ink transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none sm:inline-flex sm:px-7 sm:py-4 sm:text-lg"
                        >
                            <span aria-hidden="true">📞</span>
                            Call {site.phone}
                            <span aria-hidden="true" className="inline-flex transition-transform duration-300 group-hover:translate-x-1">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>
                            </span>
                        </a>
                    </div>

                    {/* right: simple numbered list */}
                    <ol className="min-w-0 divide-y divide-white/15 border-y border-white/15">
                        {site.signs.map((x, i) => (
                            <li key={x} className="flex items-baseline gap-3 py-4 sm:gap-6 sm:py-6">
                                <span aria-hidden="true" className="head w-8 shrink-0 text-base font-bold text-volt sm:text-xl">{String(i + 1).padStart(2, "0")}</span>
                                <span className="text-base font-medium sm:text-2xl">{x}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <p role="note" className="mt-10 flex items-start gap-3 text-sm text-slate-200 sm:mt-12 sm:text-base">
                    <span aria-hidden="true" className="text-volt">⚠</span>
                    <span>If anyone is in danger or there is a fire, call your local emergency number first, then call us.</span>
                </p>
            </div>
        </section>
    );
}