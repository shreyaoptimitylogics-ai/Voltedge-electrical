import { site } from "@/data/site";

export default function Checklist() {
    const c = site.checklistSection;

    return (
        <section id="checklist" className="bg-slate-50 px-4 py-14 sm:py-24">
            <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
                {/* Left */}
                <div className="min-w-0">
                    <p className="flex items-center gap-3 text-sm font-semibold text-ink/80">
                        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                        {c.eyebrow}
                    </p>
                    <h2 className="head mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{c.title}</h2>
                    <p className="mt-4 max-w-md text-base text-slate-600 sm:text-lg">{c.text}</p>

                    {/* Warning */}
                    <div role="note" className="mt-8 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:gap-4 sm:p-5">
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 text-red-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 3 2 20h20L12 3Zm0 6v5m0 3h.01" />
                        </svg>
                        <p className="text-sm leading-relaxed text-red-900">{c.warning}</p>
                    </div>

                    <a href={`tel:${site.phoneHref}`} className="mt-6 flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-ink/90 sm:inline-flex">
                        <span aria-hidden="true">📞</span> Call {site.phone}
                    </a>
                </div>

                {/* Right */}
                <div className="min-w-0 space-y-6">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
                        <h3 className="head text-lg font-extrabold text-ink">{c.listTitle}</h3>
                        <ol className="mt-5 space-y-4">
                            {site.checklist.map((item, i) => (
                                <li key={item} className="flex items-center gap-3 sm:gap-4">
                                    <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange-50 text-sm font-bold text-orange-600">
                                        {i + 1}
                                    </span>
                                    <span className="text-sm font-medium text-ink sm:text-base">{item}</span>
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div className="rounded-2xl bg-ink p-5 text-white sm:p-8">
                        <h3 className="head text-lg font-extrabold">{c.tipsTitle}</h3>
                        <ul className="mt-4 space-y-3">
                            {site.safetyTips.map((t) => (
                                <li key={t} className="flex gap-3 text-sm leading-relaxed text-white/80">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-orange-300" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4" />
                                    </svg>
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}