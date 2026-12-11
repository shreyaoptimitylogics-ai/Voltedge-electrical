"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

// "Monday to Friday" -> aaj is row me aata hai ya nahi
function isToday(days: string, today: number) {
    const [from, to] = days.toLowerCase().split(" to ").map((d) => DAYS.indexOf(d.trim()));
    return to === undefined ? today === from : today >= from && today <= to;
}

// "7am – 6pm" -> abhi khule hain ya nahi
function isOpen(time: string, now: Date) {
    const m = time.match(/(\d+)(am|pm)\s*[–-]\s*(\d+)(am|pm)/i);
    if (!m) return false;
    const h = (n: string, ap: string) => (Number(n) % 12) + (ap.toLowerCase() === "pm" ? 12 : 0);
    const hour = now.getHours() + now.getMinutes() / 60;
    return hour >= h(m[1], m[2]) && hour < h(m[3], m[4]);
}

export default function Hours({ title = "Opening hours" }: { title?: string }) {
    // Server par date pata nahi hoti, isliye browser me hi calculate hota hai
    const [now, setNow] = useState<Date | null>(null);
    useEffect(() => setNow(new Date()), []);

    const todayRow = now ? site.hours.findIndex(([d]) => isToday(d, now.getDay())) : -1;
    const open = now && todayRow >= 0 ? isOpen(site.hours[todayRow][1], now) : null;

    return (
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="head text-lg font-extrabold text-ink">{title}</h3>
                {open !== null && (
                    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${open ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                        <span aria-hidden="true" className={`h-2 w-2 rounded-full ${open ? "bg-emerald-500" : "bg-slate-400"}`} />
                        {open ? "Open now" : "Closed now"}
                    </span>
                )}
            </div>

            <table className="mt-4 w-full text-left text-xs sm:text-sm">
                <caption className="sr-only">{title}</caption>
                <tbody>
                {site.hours.map(([d, h], i) => {
                    const today = i === todayRow;
                    return (
                        <tr key={d} className={`border-b border-slate-100 last:border-0 ${today ? "bg-orange-50" : ""}`}>
                            <th scope="row" className={`py-3 pl-2 font-medium sm:pl-3 ${today ? "text-ink" : "text-slate-600"}`}>
                                {d}
                                {today && <span className="ml-2 inline-block rounded-full bg-orange-400 px-2 py-0.5 text-[10px] font-bold uppercase text-ink">Today</span>}
                            </th>
                            <td className={`whitespace-nowrap py-3 pr-2 text-right font-semibold sm:pr-3 ${h === "Closed" ? "text-slate-400" : "text-ink"}`}>{h}</td>
                        </tr>
                    );
                })}
                </tbody>
            </table>

            <p className="mt-4 text-xs leading-relaxed text-slate-500">{site.hoursNote}</p>
        </div>
    );
}