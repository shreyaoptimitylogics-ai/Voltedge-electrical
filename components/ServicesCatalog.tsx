"use client";

import { useState } from "react";
import { site, money } from "@/data/site";
import { BookButton } from "@/components/BookingModal";

export default function ServicesCatalog() {
    const c = site.servicesPage.catalog;
    const [seg, setSeg] = useState<"res" | "com">("res");

    return (
        <section id="catalog" className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div className="min-w-0">
                        <p className="flex items-center gap-3 text-xs font-semibold text-ink/80 sm:text-sm">
                            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange-400" />
                            {c.eyebrow}
                        </p>
                        <h2 className="head mt-4 text-balance break-words text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">{c.title}</h2>
                        <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">{c.text}</p>
                    </div>

                    {/* Home / Business toggle */}
                    <div role="radiogroup" aria-label="Show prices for"
                         className="grid w-full shrink-0 grid-cols-2 rounded-full bg-white p-1 ring-1 ring-slate-200 sm:inline-flex sm:w-auto md:self-auto">
                        {([["res", c.homeLabel], ["com", c.businessLabel]] as const).map(([v, label]) => (
                            <button key={v} type="button" role="radio" aria-checked={seg === v} onClick={() => setSeg(v)}
                                    className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition sm:px-5 ${seg === v ? "bg-ink text-white" : "text-slate-600 hover:text-ink"}`}>
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                <ul className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
                    {site.services.map((s) => {
                        const [lo, hi] = s[seg];
                        return (
                            <li key={s.id} id={s.id} className="min-w-0 scroll-mt-28">
                                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-ink/30 hover:shadow-lg sm:p-6 lg:p-7">
                                    <div className="flex items-center gap-3 sm:gap-4">
                                        <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-500">
                                            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                {s.icon.map((d) => <path key={d} d={d} />)}
                                            </svg>
                                        </span>
                                        <h3 className="head min-w-0 break-words text-lg font-extrabold leading-tight text-ink sm:text-xl">{s.title}</h3>
                                    </div>
                                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{s.text}</p>

                                    <dl className="mt-5 space-y-3 text-sm">
                                        <div>
                                            <dt className="font-semibold text-ink">{c.whenLabel}</dt>
                                            <dd className="mt-0.5 text-slate-600">{s.when}</dd>
                                        </div>
                                        <div>
                                            <dt className="font-semibold text-ink">{c.includesLabel}</dt>
                                            <dd>
                                                <ul className="mt-1.5 space-y-1.5">
                                                    {s.includes.map((x) => (
                                                        <li key={x} className="flex gap-2 text-slate-600">
                                                            <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
                                                            <span className="min-w-0">{x}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </dd>
                                        </div>
                                    </dl>

                                    <div className="mt-auto pt-6">
                                        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-5">
                                            <div className="min-w-0">
                                                <p className="text-xs text-slate-500">{c.priceLabel}</p>
                                                <p aria-live="polite" className="head mt-0.5 text-xl font-extrabold text-ink sm:text-2xl">{money(lo)} – {money(hi)}</p>
                                            </div>
                                            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{s.time}</span>
                                        </div>
                                        <BookButton service={s.id} className="mt-5 w-full cursor-pointer rounded-xl bg-ink py-3.5 text-sm font-semibold text-white transition hover:bg-ink/90 sm:py-3">
                                            {c.cta}
                                        </BookButton>
                                    </div>
                                </article>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}