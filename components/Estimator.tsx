"use client";

import { useState } from "react";
import { site, money } from "@/data/site";
import { useBooking } from "@/components/BookingModal";

const opts = [
    { label: "Normal booking", description: "Schedule at your convenience", v: false },
    { label: "Same-day service", description: "Priority sample booking", v: true },
];

const cta =
    "mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-orange-400 px-4 py-4 text-sm font-extrabold text-ink transition hover:-translate-y-0.5 hover:bg-orange-300 hover:shadow-lg sm:mt-8 sm:px-5";

export default function Estimator() {
    const [i, setI] = useState(0);
    const [urgent, setUrgent] = useState(false);
    const { openBooking } = useBooking();

    const s = site.services[i];
    const fee = urgent ? site.sameDayFee : 0;

    const baseMin = s.res[0];
    const baseMax = s.res[1];
    const totalMin = baseMin + fee;
    const totalMax = baseMax + fee;

    return (
        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">

            {/* Selection Panel */}
            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                <div className="mb-6 sm:mb-8">
                    <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-700 sm:text-xs">
                        <span className="h-2 w-2 rounded-full bg-orange-500" />
                        Quick price calculator
                    </span>
                    <h3 className="head mt-4 text-xl font-extrabold text-ink sm:text-2xl lg:text-3xl">
                        Build your service estimate
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        Choose your electrical service and booking preference to see a sample price range.
                    </p>
                </div>

                {/* Service Selection */}
                <div>
                    <label htmlFor="est-service" className="text-sm font-bold text-slate-800">
                        01. Select your service
                    </label>
                    <div className="relative mt-3">
                        <select
                            id="est-service"
                            value={i}
                            onChange={(e) => setI(Number(e.target.value))}
                            className="w-full min-w-0 cursor-pointer appearance-none truncate rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 pr-12 text-base font-semibold text-ink outline-none transition hover:border-slate-300 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100 sm:py-4 sm:text-sm"
                        >
                            {site.services.map((x, n) => (
                                <option key={x.id} value={n}>{x.title}</option>
                            ))}
                        </select>
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">↓</span>
                    </div>
                </div>

                {/* Urgency Selection */}
                <fieldset className="mt-6 min-w-0 sm:mt-8">
                    <legend className="text-sm font-bold text-slate-800">02. Choose your booking type</legend>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {opts.map((o) => {
                            const active = urgent === o.v;
                            return (
                                <label
                                    key={o.label}
                                    className={`relative flex min-w-0 cursor-pointer gap-3 rounded-xl border p-4 pr-9 transition-all ${
                                        active
                                            ? "border-orange-400 bg-orange-50 ring-2 ring-orange-100"
                                            : "border-slate-200 bg-white hover:border-slate-300"
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="urgency"
                                        checked={active}
                                        onChange={() => setUrgent(o.v)}
                                        className="mt-1 h-4 w-4 shrink-0 accent-orange-500"
                                    />
                                    <span className="min-w-0">
                                        <span className="block text-sm font-bold text-ink">{o.label}</span>
                                        <span className="mt-1 block text-xs leading-5 text-slate-500">{o.description}</span>
                                        {o.v && (
                                            <span className="mt-2 inline-block text-xs font-bold text-orange-700">
                                                +{money(site.sameDayFee)}
                                            </span>
                                        )}
                                    </span>
                                    {active && <span className="absolute right-3 top-3 text-orange-600">✓</span>}
                                </label>
                            );
                        })}
                    </div>
                </fieldset>

                {/* Selected Service Information */}
                <div className="mt-6 flex items-start gap-3 rounded-xl bg-slate-50 p-4 sm:mt-8">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-xl shadow-sm">⚡</span>
                    <div className="min-w-0">
                        <p className="break-words text-sm font-bold text-ink">{s.title}</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">Typical service time: {s.time}</p>
                    </div>
                </div>
            </div>

            {/* Estimate Summary */}
            <div className="relative min-w-0 overflow-hidden rounded-2xl bg-ink p-5 text-white shadow-xl shadow-ink/10 sm:p-8">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orange-400/10 blur-3xl" />

                <div className="relative">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-300 sm:text-xs">Your estimated cost</span>
                        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/80">Sample estimate</span>
                    </div>

                    <p aria-live="polite" className="head mt-5 break-words text-3xl font-extrabold tracking-tight sm:mt-6 sm:text-4xl xl:text-5xl">
                        {money(totalMin)} – {money(totalMax)}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white/60">
                        Estimated price range for your selected residential service.
                    </p>

                    <div className="my-6 h-px bg-white/15 sm:my-8" />

                    {/* Price Breakdown */}
                    <div className="space-y-4 text-sm">
                        <div className="flex items-start justify-between gap-4">
                            <span className="shrink-0 text-white/65">Service</span>
                            <span className="min-w-0 break-words text-right font-semibold">{s.title}</span>
                        </div>
                        <div className="flex items-start justify-between gap-4">
                            <span className="shrink-0 text-white/65">Base price</span>
                            <span className="text-right font-semibold">{money(baseMin)} – {money(baseMax)}</span>
                        </div>
                        <div className="flex items-start justify-between gap-4">
                            <span className="shrink-0 text-white/65">Same-day fee</span>
                            <span className="text-right font-semibold">{fee ? `+${money(fee)}` : money(0)}</span>
                        </div>
                    </div>

                    <div className="my-6 h-px bg-white/15" />

                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                        <span className="font-bold">Estimated total</span>
                        <span className="text-base font-extrabold text-orange-300 sm:text-lg">{money(totalMin)} – {money(totalMax)}</span>
                    </div>

                    {urgent ? (
                        <>
                            <a href={`tel:${site.phoneHref}`} className={cta}>
                                <span aria-hidden="true">📞</span>
                                <span className="min-w-0 break-words">Call for same-day: {site.phone}</span>
                            </a>
                            <p className="mt-3 text-center text-xs text-white/60">
                                Same-day jobs are booked by phone. Slots depend on availability.
                            </p>
                        </>
                    ) : (
                        <button
                            type="button"
                            onClick={() => openBooking({ service: s.id })}
                            className={`${cta} group cursor-pointer`}
                        >
                            Book a visit
                            <span
                                aria-hidden="true"
                                className="inline-flex transition-transform duration-300 group-hover:translate-x-1"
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
                            </span>
                        </button>
                    )}

                    <p className="mt-4 text-center text-xs leading-5 text-white/45">
                        Final pricing is confirmed after a site visit. This is a demo estimate only.
                    </p>
                </div>
            </div>
        </div>
    );
}