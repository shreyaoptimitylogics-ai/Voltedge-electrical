import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookingProvider } from "@/components/BookingModal";
import SmoothScroll from "@/components/SmoothScroll";

const body = Instrument_Sans({ subsets: ["latin"] });
const head = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-head" });

export const metadata: Metadata = {
    title: {
        default: `${site.name} | Demo Website`,
        template: `%s | ${site.name}`,
    },
    description: "Demo website for a fictional electrician.",
    robots: { index: false, follow: false },
    icons: {
        icon: "/favicon.ico",
    },
};
export const viewport: Viewport = { viewportFit: "cover", themeColor: "#0c2a2b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body className={`${body.className} ${head.variable}`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <SmoothScroll />
        <BookingProvider>
            <Header />
            {children}
            <Footer />
        </BookingProvider>
        </body>
        </html>
    );
}