import { site } from "@/data/site";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
    const c = site.contactSection;
    const rows = [
        { label: "Phone", value: site.phone, href: `tel:${site.phoneHref}`, icon: "M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" },
        { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: "M4 6h16v12H4zM4 7l8 6 8-6" },
        { label: "Address", value: site.address, href: "", icon: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
    ];

    return (
        <section id="contact" className="bg-slate-50 px-4 py-14 sm:py-24">
            <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
                {/* Left: details */}
                <div className="min-w-0">
                    <p className="flex items-center gap-3 text-sm font-semibold text-ink/80">
                        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                        {c.eyebrow}
                    </p>
                    <h2 className="head mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{c.title}</h2>
                    <p className="mt-4 max-w-md text-base text-slate-600 sm:text-lg">{c.text}</p>

                    <ul className="mt-8 space-y-5 sm:mt-10">
                        {rows.map((r) => (
                            <li key={r.label} className="flex items-start gap-4">
                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-orange-500 shadow-sm ring-1 ring-slate-200">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d={r.icon} />
                                    </svg>
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">{r.label}</span>
                                    {r.href ? (
                                        <a href={r.href} className="mt-0.5 block break-all text-sm font-semibold text-ink hover:underline sm:text-base">{r.value}</a>
                                    ) : (
                                        <span className="mt-0.5 block text-sm font-semibold text-ink sm:text-base">{r.value}</span>
                                    )}
                                </span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:mt-10 sm:p-6">
                        <h3 className="head text-lg font-extrabold text-ink">{c.hoursTitle}</h3>
                        <table className="mt-3 w-full text-left text-sm">
                            <caption className="sr-only">{c.hoursTitle}</caption>
                            <tbody>
                            {site.hours.map(([d, h]) => (
                                <tr key={d} className="border-b border-slate-100 last:border-0">
                                    <th scope="row" className="py-2.5 font-medium text-slate-600">{d}</th>
                                    <td className={`py-2.5 text-right font-semibold ${h === "Closed" ? "text-slate-400" : "text-ink"}`}>{h}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        <p className="mt-3 text-xs text-slate-500">{site.hoursNote}</p>
                    </div>
                </div>

                {/* Right: form */}
                <div className="min-w-0 text-slate-800"><ContactForm /></div>
            </div>
        </section>
    );
}