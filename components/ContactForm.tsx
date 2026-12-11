"use client";

import { useState } from "react";

export default function ContactForm() {
    const [ref, setRef] = useState("");

    // mobile par 16px, taaki iPhone input par zoom na kare
    const field =
        "mt-2 block w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-ink focus:bg-white focus:ring-4 focus:ring-volt/20 sm:text-sm";
    const label = "block text-sm font-semibold text-slate-700";

    return (
        <form
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5"
            onSubmit={(e) => {
                e.preventDefault();
                setRef(`DEMO-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
                e.currentTarget.reset();
            }}
        >
            <div className="bg-ink px-5 py-6 text-white sm:px-8 sm:py-7">
                <h3 className="head text-xl font-bold sm:text-3xl">Send us a message</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-white/70">
                    Got a question? We usually reply within one working day.
                </p>
            </div>

            <div className="space-y-5 p-5 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="c-name" className={label}>
                            Full name <span className="text-red-500">*</span>
                        </label>
                        <input id="c-name" name="name" required autoComplete="off" placeholder="Enter your name" className={field} />
                    </div>
                    <div>
                        <label htmlFor="c-contact" className={label}>
                            Phone or email <span className="text-red-500">*</span>
                        </label>
                        <input id="c-contact" name="contact" required autoComplete="off" placeholder="How should we reply?" className={field} />
                    </div>
                </div>

                <div>
                    <label htmlFor="c-msg" className={label}>
                        Message <span className="text-red-500">*</span>
                    </label>
                    <textarea id="c-msg" name="message" rows={5} required placeholder="Ask us anything…" className={`${field} resize-none`} />
                </div>

                <button type="submit" className="btn btn-ink flex w-full items-center cursor-pointer justify-center rounded-xl py-4 text-base font-bold">
                    Send message
                </button>

                {ref ? (
                    <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-medium text-emerald-800">
                        ✓ Sample message {ref}. Demo only, nothing was sent or saved.
                    </p>
                ) : (
                    <p role="status" className="text-center text-xs text-slate-500">
                        Demo form. Please don’t enter real details.
                    </p>
                )}
            </div>
        </form>
    );
}