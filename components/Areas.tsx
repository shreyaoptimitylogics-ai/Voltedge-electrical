"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";

const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

// site.hours padhkar: abhi khule hain ya nahi
function openNow(now: Date) {
    const today = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    for (const [days, time] of site.hours) {
        const [from, to] = days.toLowerCase().split(" to ").map((d) => DAYS.indexOf(d.trim()));
        const inDays = to === undefined ? today === from : today >= from && today <= to;
        if (!inDays) continue;
        const m = time.match(/(\d+)(am|pm)\s*[–-]\s*(\d+)(am|pm)/i);
        if (!m) return false;
        const h = (n: string, ap: string) => (Number(n) % 12) + (ap.toLowerCase() === "pm" ? 12 : 0);
        return hour >= h(m[1], m[2]) && hour < h(m[3], m[4]);
    }
    return false;
}

export default function Areas() {
    const a = site.areasSection;
    const [open, setOpen] = useState<boolean | null>(null);
    useEffect(() => setOpen(openNow(new Date())), []);

    return (
        <section id="areas" className="bg-slate-50 px-4 py-14 sm:py-24">
            <div className="mx-auto max-w-6xl">
                <p className="flex items-center gap-3 text-sm font-semibold text-ink/80">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                    {a.eyebrow}
                </p>
                <h2 className="head mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{a.title}</h2>
                <p className="mt-4 max-w-xl text-base text-slate-600 sm:text-lg">{a.text}</p>

                <div className="mt-8 grid gap-6 sm:mt-12 lg:grid-cols-[1.4fr_1fr]">
                    {/* Areas */}
                    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
                        <h3 className="head text-lg font-extrabold text-ink">{a.listTitle}</h3>
                        <p className="mt-1 text-xs text-slate-500">Typical response time (sample)</p>
                        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                            {site.areas.map(([name, time]) => (
                                <li key={name} className="flex items-center justify-between gap-4 border-b border-slate-100 py-3.5">
                                    <span className="flex items-center gap-3 font-semibold text-ink">
                                        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
                                            <circle cx="12" cy="9.5" r="2.5" />
                                        </svg>
                                        {name}
                                    </span>
                                    <span className="shrink-0 text-sm text-slate-500">{time}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-5 text-sm text-slate-500">
                            {a.notListed}{" "}
                            <a href={`tel:${site.phoneHref}`} className="whitespace-nowrap font-semibold text-ink underline underline-offset-4">{site.phone}</a>
                        </p>
                    </div>

                    {/* Hours */}
                    <div className="min-w-0 rounded-2xl bg-ink p-5 text-white sm:p-8">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h3 className="head text-lg font-extrabold">{a.hoursTitle}</h3>
                            {open !== null && (
                                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                                    <span aria-hidden="true" className={`h-2 w-2 rounded-full ${open ? "bg-emerald-400" : "bg-slate-400"}`} />
                                    {open ? "Open now" : "Closed now"}
                                </span>
                            )}
                        </div>
                        <table className="mt-5 w-full text-left text-sm">
                            <caption className="sr-only">{a.hoursTitle}</caption>
                            <tbody>
                            {site.hours.map(([d, h]) => (
                                <tr key={d} className="border-b border-white/10 last:border-0">
                                    <th scope="row" className="py-3 font-medium text-white/80">{d}</th>
                                    <td className={`py-3 text-right font-semibold ${h === "Closed" ? "text-white/40" : ""}`}>{h}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        <p className="mt-4 text-xs leading-relaxed text-white/60">{site.hoursNote}</p>
                        <Link href="/contact" className="mt-6 inline-flex rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-ink">
                            Contact us
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}