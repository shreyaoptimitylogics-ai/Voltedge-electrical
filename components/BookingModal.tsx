"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { site, money } from "@/data/site";

type OpenOptions = { service?: string; sameDay?: boolean };

const BookingContext = createContext<{ openBooking: (o?: OpenOptions) => void }>({
    openBooking: () => {},
});

// Kisi bhi client component me: const { openBooking } = useBooking();
export const useBooking = () => useContext(BookingContext);

// Local time me YYYY-MM-DD (toISOString UTC deta hai, jo India jaise time zone me galat din de sakta hai)
const localDate = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const field =
    "mt-2 block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-ink focus:bg-white focus:ring-4 focus:ring-orange-100";
const label = "block text-sm font-semibold text-slate-700";

export function BookingProvider({ children }: { children: ReactNode }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [service, setService] = useState("");
    const [sameDay, setSameDay] = useState(false);
    const [minDate, setMinDate] = useState("");
    const [ref, setRef] = useState("");

    const openBooking = useCallback((o: OpenOptions = {}) => {
        setService(o.service ?? "");
        setSameDay(!!o.sameDay);
        // Normal booking: sabse jaldi kal ki date (aaj ka din same-day hai, jo sirf call se hota hai)
        const d = new Date();
        d.setDate(d.getDate() + 1);
        setMinDate(localDate(d));
        setRef("");
        dialog.current?.showModal();
        document.body.style.overflow = "hidden";
    }, []);

    const close = () => dialog.current?.close();

    return (
        <BookingContext.Provider value={{ openBooking }}>
            {children}

            <dialog
                ref={dialog}
                aria-labelledby="booking-title"
                onClose={() => (document.body.style.overflow = "")}
                // bahar (blur wale hisse) par click karne se band ho
                onClick={(e) => e.target === dialog.current && close()}
                className="m-auto w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-ink/40 backdrop:backdrop-blur-sm open:animate-[pop_.25s_ease-out] motion-reduce:open:animate-none"
            >
                <form
                    className="max-h-[85svh] overflow-y-auto"
                    onSubmit={(e) => {
                        e.preventDefault();
                        setRef(`DEMO-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
                        e.currentTarget.reset();
                    }}
                >
                    {/* Header */}
                    <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-ink px-6 py-5 text-white sm:px-8">
                        <div>
                            <h2 id="booking-title" className="head text-2xl font-extrabold">Book a visit</h2>
                            <p className="mt-1 text-sm text-white/70">Pick a service and a time that suits you.</p>
                        </div>
                        <button
                            type="button"
                            onClick={close}
                            aria-label="Close"
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-lg transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="space-y-5 p-6 sm:p-8">
                        {ref ? (
                            <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                                <p className="font-bold text-emerald-800">Booking request {ref} received</p>
                                <p className="mt-1 text-sm text-emerald-700">Demo only, nothing was sent or saved.</p>
                                <button type="button" onClick={close} className="mt-4 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white">
                                    Done
                                </button>
                            </div>
                        ) : (
                            <>
                                {/* Service */}
                                <div>
                                    <label htmlFor="b-service" className={label}>Service <span className="text-red-500">*</span></label>
                                    <select id="b-service" name="service" required value={service} onChange={(e) => setService(e.target.value)} className={field}>
                                        <option value="" disabled>Select a service</option>
                                        {site.services.map((s) => (
                                            <option key={s.id} value={s.id}>{s.title}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Booking type */}
                                <fieldset>
                                    <legend className={label}>Booking type</legend>
                                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                                        {[
                                            { v: false, t: "Normal booking", d: "From tomorrow" },
                                            { v: true, t: "Same-day", d: `+${money(site.sameDayFee)}, by phone only` },
                                        ].map((o) => (
                                            <label
                                                key={o.t}
                                                className={`flex cursor-pointer gap-3 rounded-xl border p-3.5 transition ${
                                                    sameDay === o.v ? "border-orange-400 bg-orange-50" : "border-slate-200 hover:border-slate-300"
                                                }`}
                                            >
                                                <input type="radio" name="booking" checked={sameDay === o.v} onChange={() => setSameDay(o.v)} className="mt-0.5 accent-orange-500" />
                                                <span>
                                                    <span className="block text-sm font-bold text-ink">{o.t}</span>
                                                    <span className="block text-xs text-slate-500">{o.d}</span>
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </fieldset>

                                {sameDay ? (
                                    /* Same-day: online booking nahi, sirf call */
                                    <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5 text-center sm:p-6">
                                        <p className="head text-lg font-extrabold text-ink">Same-day jobs are booked by phone</p>
                                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                                            We need to check today’s free slots with you. Call us and we’ll confirm a time straight away.
                                        </p>
                                        <a
                                            href={`tel:${site.phoneHref}`}
                                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-400 py-4 text-base font-extrabold text-ink transition hover:bg-orange-300"
                                        >
                                            <span aria-hidden="true">📞</span> Call {site.phone}
                                        </a>
                                        <p className="mt-3 text-xs text-slate-500">
                                            +{money(site.sameDayFee)} same-day fee. Slots depend on availability.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setSameDay(false)}
                                            className="mt-4 text-sm font-semibold text-ink underline underline-offset-4"
                                        >
                                            Not urgent? Book a normal visit instead
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        {/* Date + time */}
                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="b-date" className={label}>Preferred date <span className="text-red-500">*</span></label>
                                                <input
                                                    id="b-date"
                                                    name="date"
                                                    type="date"
                                                    required
                                                    min={minDate}
                                                    className={field}
                                                    onChange={(e) => {
                                                        const el = e.currentTarget;
                                                        const day = el.value ? new Date(`${el.value}T00:00`).getDay() : -1;
                                                        el.setCustomValidity(day === 0 ? "We’re closed on Sundays. Please pick another day." : "");
                                                    }}
                                                />
                                                <p className="mt-1.5 text-xs text-slate-500">From tomorrow, Monday to Saturday.</p>
                                            </div>
                                            <div>
                                                <label htmlFor="b-time" className={label}>Time</label>
                                                <select id="b-time" name="time" defaultValue="any" className={field}>
                                                    <option value="any">Any time</option>
                                                    <option value="morning">Morning (7am–12pm)</option>
                                                    <option value="afternoon">Afternoon (12pm–6pm)</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* Area */}
                                        <div>
                                            <label htmlFor="b-area" className={label}>Your area <span className="text-red-500">*</span></label>
                                            <select id="b-area" name="area" required defaultValue="" className={field}>
                                                <option value="" disabled>Select your area</option>
                                                {site.areas.map(([a]) => (
                                                    <option key={a} value={a}>{a}</option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Name + phone */}
                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="b-name" className={label}>Full name <span className="text-red-500">*</span></label>
                                                <input id="b-name" name="name" required autoComplete="off" placeholder="Enter your name" className={field} />
                                            </div>
                                            <div>
                                                <label htmlFor="b-phone" className={label}>Phone <span className="text-red-500">*</span></label>
                                                <input id="b-phone" name="phone" type="tel" required autoComplete="off" placeholder="Enter your number" className={field} />
                                            </div>
                                        </div>

                                        {/* Notes */}
                                        <div>
                                            <label htmlFor="b-notes" className={label}>What’s the problem? <span className="font-normal text-slate-400">(optional)</span></label>
                                            <textarea id="b-notes" name="notes" rows={3} placeholder="e.g. kitchen lights flicker when the oven is on" className={`${field} resize-none`} />
                                        </div>

                                        <button type="submit" className="flex w-full items-center justify-center rounded-xl bg-orange-400 py-4 text-base font-extrabold text-ink transition hover:bg-orange-300">
                                            Book visit
                                        </button>
                                        <p className="text-center text-xs text-slate-500">Demo form. Please don’t enter real details.</p>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                </form>
            </dialog>

            <style>{`@keyframes pop{from{opacity:0;transform:translateY(12px) scale(.98)}}`}</style>
        </BookingContext.Provider>
    );
}

// Server components (jaise Hero) ke liye chhota button
export function BookButton({ className = "", children = "Book a visit", service }: { className?: string; children?: ReactNode; service?: string }) {
    const { openBooking } = useBooking();
    return (
        <button type="button" onClick={() => openBooking({ service })} className={className}>
            {children}
        </button>
    );
}