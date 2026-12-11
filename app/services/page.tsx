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
        <main id="main" className="overflow-x-clip">
            {/* Hero */}
            <section className="bg-ink px-4 py-12 text-white sm:px-6 sm:py-20 lg:py-28">
                <div className="mx-auto max-w-6xl">
                    <p className="flex items-center gap-3 text-xs font-semibold text-white/80 sm:text-sm">
                        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange-400" />
                        {hero.eyebrow}
                    </p>
                    <h1 className="head mt-4 max-w-3xl text-balance break-words text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                        {hero.title}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:mt-5 sm:text-lg">{hero.text}</p>

                    <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                        <BookButton className="w-full cursor-pointer rounded-full bg-orange-400 px-6 py-3.5 text-center text-sm font-bold text-ink transition hover:bg-orange-300 sm:w-auto sm:py-3" />
                        <a href={`tel:${site.phoneHref}`}
                           className="flex w-full items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-center text-sm font-bold transition hover:bg-white hover:text-ink sm:w-auto sm:py-3">
                            Call {site.phone}
                        </a>
                    </div>

                    <ul className="mt-8 grid grid-cols-1 gap-3 text-sm text-white/80 sm:mt-10 sm:grid-cols-2 lg:flex lg:flex-wrap lg:gap-x-8">
                        {site.trust.map((t) => (
                            <li key={t} className="flex items-start gap-2">
                                <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
                                <span className="min-w-0">{t}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <ServicesCatalog />

            {/* Guarantee */}
            <section id="guarantee" className="bg-white px-4 py-12 sm:px-6 sm:py-20 lg:py-24">
                <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-2xl bg-ink p-5 text-white sm:gap-8 sm:rounded-3xl sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
                    <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                        <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-orange-300 sm:h-14 sm:w-14">
                            <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4" />
                            </svg>
                        </span>
                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-orange-300">{guarantee.eyebrow}</p>
                            <h2 className="head mt-1 text-balance break-words text-xl font-extrabold sm:text-3xl">{guarantee.title}</h2>
                            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">{site.guarantee}</p>
                        </div>
                    </div>
                    <BookButton className="w-full shrink-0 cursor-pointer rounded-full bg-white px-6 py-3.5 text-center text-sm font-bold text-ink transition hover:bg-slate-200 sm:w-auto sm:self-start sm:py-3 lg:self-center" />
                </div>
            </section>
        </main>
    );
}