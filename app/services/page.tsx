import type { Metadata } from "next";
import { site } from "@/data/site";
import { BookButton } from "@/components/BookingModal";
import ServicesCatalog from "@/components/ServicesCatalog";

export const metadata: Metadata = {
    title: "Electrical Services",
    description: "Residential and commercial electrical services with upfront sample pricing.",
};

export default function Services() {
    const { hero, guarantee } = site.servicesPage;

    return (
        <main id="main">
            {/* Hero */}
            <section className="bg-ink px-4 py-14 text-white sm:py-24">
                <div className="mx-auto max-w-6xl">
                    <p className="flex items-center gap-3 text-sm font-semibold text-white/80">
                        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                        {hero.eyebrow}
                    </p>
                    <h1 className="head mt-4 max-w-3xl text-balance text-3xl font-extrabold tracking-tight sm:text-6xl">{hero.title}</h1>
                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{hero.text}</p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <BookButton className="rounded-full bg-orange-400 px-6 py-3 text-sm font-bold cursor-pointer text-ink transition hover:bg-orange-300" />
                        <a href={`tel:${site.phoneHref}`} className="rounded-full border border-white/30 px-6 py-3 text-center text-sm font-bold transition hover:bg-white hover:text-ink">
                            Call {site.phone}
                        </a>
                    </div>

                    <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
                        {site.trust.map((t) => (
                            <li key={t} className="flex items-center gap-2">
                                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-orange-300" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
                                {t}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <ServicesCatalog />

            {/* Guarantee */}
            <section id="guarantee" className="bg-white px-4 py-14 sm:py-24">
                <div className="mx-auto flex max-w-6xl flex-col gap-8 rounded-3xl bg-ink p-6 text-white sm:p-12 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-col gap-5 sm:flex-row">
                        <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-orange-300">
                            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4" />
                            </svg>
                        </span>
                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-orange-300">{guarantee.eyebrow}</p>
                            <h2 className="head mt-1 text-2xl font-extrabold sm:text-3xl">{guarantee.title}</h2>
                            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">{site.guarantee}</p>
                        </div>
                    </div>
                    <BookButton className="shrink-0 self-start rounded-full cursor-pointer bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-slate-200 md:self-center" />
                </div>
            </section>
        </main>
    );
}