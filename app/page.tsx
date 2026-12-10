import Hero from "@/components/Hero";
import ServicesList from "@/components/ServicesList";
import Emergency from "@/components/Emergency";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Areas from "@/components/Areas";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import WhoWeAre from "@/components/WhoWeAre";

export default function Home() {
    return (
        <>
            <Hero />
            <WhoWeAre />
            <ServicesList />
            <Emergency />
            <HowItWorks />
            <Pricing />
            <About />
            <Gallery />
            <Reviews />
            <Areas />
            <Faq />
            <Contact />
        </>
    );
}