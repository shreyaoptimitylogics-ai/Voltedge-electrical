import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
    const f = site.footer;
    const heading = "text-sm font-semibold uppercase tracking-wider text-white";

    return (
        <footer className="bg-ink px-4 pt-12 text-slate-300 sm:pt-16">
            <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
                {/* Brand */}
                <div>
                    <Link href="/" aria-label={`${site.name} home`} className="inline-block rounded-xl bg-white px-4 py-2.5">
                        <img src={site.logo} alt={site.name} width={180} height={56} className="h-10 w-auto object-contain" />
                    </Link>
                    <p className="mt-5 max-w-xs text-sm leading-relaxed">{f.about}</p>
                    <a href={`tel:${site.phoneHref}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-400 px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-orange-300">
                        <span aria-hidden="true">📞</span> {site.phone}
                    </a>
                </div>

                {/* Links */}
                <nav aria-label="Footer">
                    <p className={heading}>{f.linksTitle}</p>
                    <ul className="mt-4 space-y-2.5 text-sm">
                        {f.links.map(([label, href]) => (
                            <li key={href}>
                                <Link href={href} className="transition hover:text-white">{label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Hours */}
                <div>
                    <p className={heading}>{f.hoursTitle}</p>
                    <ul className="mt-4 space-y-2.5 text-sm">
                        {site.hours.map(([d, h]) => (
                            <li key={d} className="flex justify-between gap-4 sm:block">
                                <span className="text-white/60">{d}</span>
                                <span className="sm:block">{h}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div className="min-w-0">
                    <p className={heading}>{f.contactTitle}</p>
                    <ul className="mt-4 space-y-2.5 text-sm">
                        <li><a href={`tel:${site.phoneHref}`} className="transition hover:text-white">{site.phone}</a></li>
                        <li><a href={`mailto:${site.email}`} className="break-all transition hover:text-white">{site.email}</a></li>
                        <li>{site.address}</li>
                    </ul>
                </div>
            </div>

            <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/50 sm:mt-14 sm:flex-row sm:justify-between">
                <p>© 2026 {site.name}. All rights reserved.</p>
                <p>{site.demoNotice}</p>
            </div>
        </footer>
    );
}