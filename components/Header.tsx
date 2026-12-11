"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { useBooking } from "@/components/BookingModal";

const links = [
    ["Services", "/services"],
    ["How it works", "/#how"],
    ["Areas", "/areas-contact#areas"],
    ["Pricing", "/#pricing"],
    ["FAQ", "/#faq"],
    ["Contact", "/contact"],
];

function Arrow({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-5 w-5 shrink-0 transition-transform ${className}`}
             fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}

function PhoneIcon({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-5 w-5 shrink-0 ${className}`}
             fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
    );
}

export default function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const { openBooking } = useBooking();

    // sirf page wale links active dikhte hain (#hash wale links same page par hote hain)
    const isActive = (href: string) => {
        const base = href.split("#")[0];
        return base !== "/" && pathname.startsWith(base);
    };

    useEffect(() => {
        const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("keydown", k);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("keydown", k);
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    // route badalne par menu band
    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    return (
        <header className="sticky top-0 z-50">
            <nav aria-label="Main"
                 className={`border-b border-ink/15 bg-paper/90 backdrop-blur-md transition-shadow duration-300 ${scrolled || open ? "shadow-lg" : "shadow-none"}`}>
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:py-3">
                    <Link href="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)}
                          className="min-w-0 rounded-md transition hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                        <img src={site.logo} alt={site.name} width={400} height={200} fetchPriority="high"
                             className="h-11 w-auto object-contain sm:h-16" />
                    </Link>

                    {/* desktop links */}
                    <ul className="hidden items-center gap-1 text-sm font-semibold text-ink lg:flex">
                        {links.map(([l, h]) => (
                            <li key={h}>
                                <Link href={h} aria-current={isActive(h) ? "page" : undefined}
                                      className="group relative block whitespace-nowrap rounded-full px-2 py-2 transition hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink xl:px-4">
                                    {l}
                                    <span aria-hidden="true"
                                          className={`absolute inset-x-2 bottom-1 h-0.5 origin-left rounded-full bg-ink transition-transform duration-300 xl:inset-x-4 ${isActive(h) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="flex shrink-0 items-center gap-2">
                        {/* desktop only buttons */}
                        <button type="button" onClick={() => openBooking()}
                                className="hidden items-center rounded-full border-2 cursor-pointer border-ink px-5 py-2 text-sm font-bold text-ink transition hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink xl:inline-flex">
                            Book a visit
                        </button>
                        <div className="hidden lg:block">
                            <a href={`tel:${site.phoneHref}`} className="btn btn-ink group inline-flex items-center gap-2 !px-5 !py-2.5">
                                <PhoneIcon /> Call now
                            </a>
                        </div>

                        {/* hamburger (mobile / tablet) */}
                        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu"
                                aria-label={open ? "Close menu" : "Open menu"}
                                className="relative h-11 w-11 rounded-full border border-ink/40 text-ink transition hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:hidden">
                            <span aria-hidden="true" className={`absolute left-3 h-0.5 w-5 bg-current transition-all duration-300 ${open ? "top-5 rotate-45" : "top-3.5"}`} />
                            <span aria-hidden="true" className={`absolute left-3 top-5 h-0.5 w-5 bg-current transition-all duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
                            <span aria-hidden="true" className={`absolute left-3 h-0.5 w-5 bg-current transition-all duration-300 ${open ? "top-5 -rotate-45" : "top-[1.625rem]"}`} />
                        </button>
                    </div>
                </div>

                {/* mobile menu */}
                {open && (
                    <div id="mobile-menu" className="lg:hidden">
                        <ul data-lenis-prevent
                            className="mx-auto flex max-h-[calc(100svh-5rem)] max-w-6xl flex-col overflow-y-auto border-t border-ink/15 px-4 pb-5 pt-2 text-ink">
                            {links.map(([l, h]) => (
                                <li key={h} className="border-b border-ink/10">
                                    <Link href={h} onClick={() => setOpen(false)} aria-current={isActive(h) ? "page" : undefined}
                                          className="group flex items-center justify-between py-3 text-base font-semibold sm:py-4 sm:text-lg">
                                        <span className={isActive(h) ? "underline underline-offset-8" : ""}>{l}</span>
                                        <Arrow className="group-hover:translate-x-1" />
                                    </Link>
                                </li>
                            ))}

                            <li className="pt-5">
                                <button type="button" onClick={() => { setOpen(false); openBooking(); }}
                                        className="flex w-full items-center justify-center rounded-full border-2 border-ink py-3 font-bold text-ink transition hover:bg-ink hover:text-white">
                                    Book a visit
                                </button>
                            </li>

                            <li className="pt-3">
                                <a href={`tel:${site.phoneHref}`} onClick={() => setOpen(false)}
                                   className="btn btn-ink flex w-full items-center justify-center gap-2 !py-3.5">
                                    <PhoneIcon /> Call now
                                </a>
                            </li>
                        </ul>
                    </div>
                )}
            </nav>
        </header>
    );
}