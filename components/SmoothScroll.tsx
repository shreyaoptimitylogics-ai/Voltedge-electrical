"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Poori site par smooth scroll. Menu ya booking popup khulne par (body overflow hidden) page scroll ruk jata hai.
export default function SmoothScroll() {
    useEffect(() => {
        // jo log kam motion chahte hain, unke liye normal scroll
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const lenis = new Lenis({
            autoRaf: true,
            lerp: 0.1,
            anchors: { offset: -100 }, // #faq jaise links par sticky header ke neeche ruke
        });

        // Header menu / BookingModal body.style.overflow = "hidden" karte hain
        const sync = () => (document.body.style.overflow === "hidden" ? lenis.stop() : lenis.start());
        const mo = new MutationObserver(sync);
        mo.observe(document.body, { attributes: true, attributeFilter: ["style"] });

        // Doosre page se "/#faq" par aaye to sahi jagah scroll ho
        if (window.location.hash) {
            const target = document.querySelector(window.location.hash);
            if (target) setTimeout(() => lenis.scrollTo(target as HTMLElement, { offset: -100, immediate: true }), 50);
        }

        return () => {
            mo.disconnect();
            lenis.destroy();
        };
    }, []);

    return null;
}