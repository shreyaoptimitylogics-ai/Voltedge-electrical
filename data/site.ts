export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

// Icons: SVG ka path "d" (viewBox 0 0 24 24, stroke wale icons)

export const site = {
    /* =========================================================
       BUSINESS INFO (Header, Footer, Contact, har jagah)
       ========================================================= */
    name: "VoltEdge Electrical",
    proposition: "Reliable Electrical Services for Every Space",
    logo: "/images/voltedge-electrical-logo.webp",
    subline: "Upfront quotes, clear timings and a safety check on every job.",
    phone: "(555) 010-0142",
    phoneHref: "5550100142",
    email: "electrical@example.com",
    address: "45 Sample Avenue, Springfield (fictional)",
    licence: "DEMO-0000",
    demoNotice: "Demo website, fictional business. Prices, reviews and images are illustrative.",
    emergencyNote: "Emergency callouts available (sample)",

    /* =========================================================
       OPENING HOURS (Areas, Contact, Footer)
       ========================================================= */
    hours: [["Monday to Friday", "7am – 6pm"], ["Saturday", "8am – 2pm"], ["Sunday", "Closed"]],
    hoursNote: "Emergency callouts outside these hours are available (sample).",

    /* =========================================================
       HERO
       ========================================================= */
    // Hero ka "what is going on?" picker: label, kaunsi service, urgent hai ya nahi
    symptoms: [
        { label: "Lights flicker or dim", id: "fault", urgent: false },
        { label: "Breaker keeps tripping", id: "switchboard", urgent: false },
        { label: "Burning smell or sparks", id: "fault", urgent: true },
        { label: "Adding lights or a fan", id: "lighting", urgent: false },
        { label: "EV charger or new appliance", id: "ev", urgent: false },
        { label: "Safety check before buying or renting", id: "safety", urgent: false },
    ],
    trust: ["Same-day slots (sample)", "Upfront quotes", "Tidy workmanship"],
    credentials: ["Licensed and insured (sample, illustrative)", `Licence no. ${"DEMO-0000"} (fictional)`, "Work guarantee (sample)"],

    /* =========================================================
       WHO WE ARE (WhoWeAre.tsx)
       ========================================================= */
    whoWeAre: {
        eyebrow: "Who we are",
        title: "is a dedicated team of skilled electricians.", // naam ke baad aata hai
        text: "We provide safe, reliable and efficient electrical services for homes and small businesses.",
        cta: { label: "Explore our services", href: "/services" },
        image: "/images/complete-electrition.webp",
        imageAlt: "Electrician working on a switchboard",
        badge: "Safety First",
        features: [
            { label: "Trusted Service", icon: "M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5h4v5", accent: false },
            { label: "On-Time Support", icon: "M13 2 5 13h6l-1 9 8-11h-6l1-9Z", accent: true },
            { label: "Expert Team", icon: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1v-4Zm16 0h-3v5h2a1 1 0 0 0 1-1v-4Zm-3 5c0 1.5-2 2.5-4 2.5", accent: false },
        ],
    },

    /* =========================================================
       SERVICES (ServicesList, Estimator, BookingModal, ContactForm)
       ========================================================= */
    services: [
        { id: "wiring", icon: ["M12 22v-5", "M9 8V2", "M15 8V2", "M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"], title: "Wiring and rewiring", text: "New circuits, power points and full rewires.", when: "Old or faulty wiring, renovations, extensions.", time: "2–6 hrs", res: [180, 450], com: [320, 900], includes: ["Inspection of existing circuits", "New cabling and sockets", "Testing and tidy finish"] },
        { id: "lighting", icon: ["M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5", "M9 18h6", "M10 22h4"], title: "Lighting and fans", text: "Downlights, feature lights and ceiling fans.", when: "Dim rooms, upgrades to LED, new fans.", time: "1–3 hrs", res: [90, 260], com: [160, 480], includes: ["Fitting and wiring", "Dimmer or switch options", "Old fittings removed"] },
        { id: "switchboard", icon: ["M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z", "M9 7h6", "M9 12h6", "M9 17h6"], title: "Switchboard and fuse upgrades", text: "Safer boards with modern protection.", when: "Old fuses, frequent trips, adding new circuits.", time: "3–6 hrs", res: [350, 900], com: [600, 1800], includes: ["New board and breakers", "Circuit labelling", "Final safety test"] },
        { id: "fault", icon: ["M3 11a8 8 0 1 0 16 0a8 8 0 1 0-16 0", "m21 21-4.3-4.3"], title: "Fault finding", text: "Trace and fix lost power or tripping circuits.", when: "Power loss, buzzing, repeated breaker trips.", time: "1–3 hrs", res: [120, 300], com: [200, 520], includes: ["Diagnosis on site", "Repair or clear options", "Written findings"] },
        { id: "ev", icon: ["M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2", "M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1", "m11 7-3 5h4l-3 5", "M22 11v2"], title: "EV charger and appliance install", text: "Chargers, ovens, cooktops and more.", when: "New EV, new oven, moving appliances.", time: "2–4 hrs", res: [280, 700], com: [450, 1200], includes: ["Dedicated circuit", "Mounting and connection", "Commissioning test"] },
        { id: "safety", icon: ["M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", "m9 12 2 2 4-4"], title: "Safety inspection", text: "A full check of your electrical system.", when: "Buying or renting, older homes, peace of mind.", time: "1–2 hrs", res: [110, 240], com: [180, 420], includes: ["Visual and test checks", "Plain-language report", "Priority list of fixes"] },
    ],

    /* =========================================================
       SERVICES PAGE (app/services/page.tsx, ServicesCatalog.tsx)
       ========================================================= */
    servicesPage: {
        hero: {
            eyebrow: "Our services",
            title: "Electrical solutions. Done right.",
            text: "From everyday repairs to complete installations, we provide safe, tidy and reliable electrical work for homes and small businesses.",
        },
        catalog: {
            eyebrow: "What we do",
            title: "Pick a service",
            text: "Switch between home and business to see sample price ranges.",
            homeLabel: "For homes",
            businessLabel: "For businesses",
            whenLabel: "When you need it",
            includesLabel: "What’s included",
            priceLabel: "Sample price range",
            cta: "Book this service",
        },
        guarantee: { eyebrow: "Our commitment", title: "Work you can feel confident about." },
    },

    /* =========================================================
       PRICING / BOOKING (Estimator, BookingModal)
       ========================================================= */
    sameDayFee: 60,

    /* =========================================================
       HOW IT WORKS (HowItWorks.tsx)
       ========================================================= */
    howItWorks: {
        eyebrow: "How it works",
        title: "Four simple steps",
        steps: [
            { title: "Call or request", text: "Tell us what is happening and where.", icon: "M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" },
            { title: "Quote", text: "You get a clear price range before we start.", icon: "M21 12a8 8 0 0 1-11.5 7.2L4 20.5l1.3-4.8A8 8 0 1 1 21 12Z" },
            { title: "Visit and fix", text: "A tidy, tested repair or install.", icon: "M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Zm0 3h16M8 3v4M16 3v4" },
            { title: "Safety check", text: "We test the work and explain what we did.", icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-3.5-9 2.5 2.5 4.5-5" },
        ],
    },

    /* =========================================================
       ABOUT US (About.tsx)
       ========================================================= */
    intro: "VoltEdge Electrical is a small team of electricians providing safe, tidy work for homes and small businesses, from fault finding and lighting to switchboard upgrades and EV chargers.",
    about: {
        eyebrow: "About us",
        title: "A small crew that cares",
        text: "VoltEdge started as a two-person team fixing local homes, and grew into a small crew that treats every job like their own.",
        quote: { text: "We wire every home like our own family lives there.", by: "Sam T., Lead electrician" },
        story: [
            { label: "The start", title: "Two electricians, one van", text: "Fixing tripping breakers and dead sockets for neighbours, one house at a time." },
            { label: "Growing", title: "Word of mouth did the rest", text: "Tidy work and fair quotes brought repeat customers, then small businesses." },
            { label: "Today", title: "A small crew, same standards", text: "Three of us now, still answering our own phone and checking every job ourselves." },
        ],
        valuesTitle: "What we stand by",
        values: [
            { title: "Safety first", text: "Every job is tested before we leave. No shortcuts, ever.", icon: "M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4" },
            { title: "Honest, upfront pricing", text: "You see a price range before we start, and no surprise extras.", icon: "M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 2 2.6 4.5 3 4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3" },
            { title: "Leave it cleaner than we found it", text: "Dust sheets down, offcuts cleared, old fittings taken away.", icon: "M4 20h16M7 20l2-9h6l2 9M10 11V4h4v7" },
        ],
        teamTitle: "Meet the crew",
        // photo khaali ho to initials dikhte hain. Photo ho to path daalein, jaise "/images/team/sam.webp"
        team: [
            { name: "Sam T.", role: "Lead electrician", specialty: "Switchboards and fault finding", photo: "/images/crew-img.webp" },
            { name: "Jordan P.", role: "Installer", specialty: "Lighting and EV chargers", photo: "/images/electrician-man.webp" },
            { name: "Alex M.", role: "Apprentice", specialty: "Safety checks, learning every trade", photo: "/images/electrician-man-with-uniform.webp" },
            { name: "Taylor R.", role: "Electrician", specialty: "Residential wiring and electrical repairs", photo: "/images/one-electician-img.webp" },
        ],
        cta: { title: "Want this crew at your place?", text: "Pick a day that suits you, or call us for anything urgent." },
    },

    /* =========================================================
       OUR WORK (Gallery.tsx)
       ========================================================= */
    gallerySection: {
        eyebrow: "Our Recent Projects",
        title: "Quality Work. Every Connection.",
        text: "Explore our recent electrical projects, from modern switchboard upgrades and lighting installations to EV charger setups and complete electrical safety inspections.",
        note: "Every project reflects our commitment to safe installations, neat workmanship and reliable results.",
        cta: {
            title: "Planning an Electrical Project?",
            text: "Whether you need a small electrical repair or a complete installation, our team is ready to help. Get in touch for a clear, upfront quote."
        },
    },
    images: {
        hero: "/images/male-electrician-uniform-working-switchboard-electricity.webp",
        gallery: [
            [
                "/images/switchboard-upgrade.jpg",
                "Modern Electrical Switchboard Upgrade",
                "An outdated fuse board replaced with a modern switchboard, featuring neatly arranged circuit breakers, clearly labelled circuits and improved electrical safety."
            ],
            [
                "/images/living-room-lighting.jpg",
                "Modern Living Room Lighting Installation",
                "Professionally installed recessed LED downlights that provide balanced illumination, enhance the room's ambience and create a clean, modern ceiling finish."
            ],
            [
                "/images/neat-cable-installation.jpg",
                "Professional Electrical Wiring and Cable Management",
                "Carefully routed and secured electrical cables with organised connections, ensuring a tidy installation that is easier to inspect and maintain."
            ],
            [
                "/images/kitchen-power-points.jpg",
                "Kitchen Power Point Installation",
                "Additional power outlets professionally installed in convenient locations, providing reliable access to electricity for everyday kitchen appliances."
            ],
            [
                "/images/home-ev-charger.jpg",
                "Home Electric Vehicle Charger Installation",
                "A dedicated EV charging unit professionally mounted in a residential garage, with neatly concealed wiring and a safe, convenient home charging setup."
            ],
            [
                "/images/electrical-safety-inspection.jpg",
                "Electrical Safety Inspection and Testing",
                "A detailed inspection of the electrical distribution board, wiring and safety devices to identify potential issues and help ensure a safe electrical system."
            ],
        ],
    },

    /* =========================================================
       EMERGENCY / SAFETY (Emergency.tsx)
       ========================================================= */
    signs: ["Sparking or buzzing socket", "Burning smell near a switchboard or outlet", "Breaker that keeps tripping", "Hot or discoloured switch plate", "Water near electrical fittings"],
    safetyTips: ["Avoid overloading a power board.", "Do not use damaged cords or plugs.", "Keep water away from sockets and appliances."],

    /* =========================================================
       REVIEWS (Reviews.tsx)
       ========================================================= */
    reviews: [
        {
            text: "We needed a complete switchboard upgrade and the team did a fantastic job. Everything was explained beforehand, the pricing was fair, and the work was completed neatly.",
            name: "Richard M.",
            job: "Switchboard upgrade",
            image: "/images/john.png"
        },
        {
            text: "Great experience from start to finish. Jordan was professional, friendly, and made sure everything was working perfectly before leaving. Highly recommended!",
            name: "Sarah W.",
            job: "Electrical installation",
            image: "/images/khushi.jpg"
        },
        {
            text: "Had an electrical issue that needed attention quickly. They responded promptly, arrived on time, and sorted it out efficiently. Really appreciate the honest service.",
            name: "Michael T.",
            job: "Emergency electrical repair",
            image: "/images/manav.jpg"
        },
        {
            text: "Very impressed with the quality of work. The electrician was knowledgeable, took care of every detail, and left the area clean and tidy. Excellent service!",
            name: "Emily R.",
            job: "Lighting installation",
            image: "/images/ronki.png"
        },
        {
            text: "From booking to completion, everything was smooth. The quote was clear, there were no unexpected costs, and the team was genuinely helpful throughout.",
            name: "David K.",
            job: "Home electrical repairs",
            image: "/images/roi.jpg"
        },
        {
            text: "Finally found an electrician I can rely on! They were punctual, professional, and took the time to explain what needed fixing. Will definitely use them again.",
            name: "Jessica L.",
            job: "Safety inspection",
            image: "/images/krina.jpg"
        },
    ],

    /* =========================================================
       SERVICE AREAS (Areas.tsx, BookingModal)
       ========================================================= */
    areas: [["Northfield", "~45 min"], ["Riverside", "~30 min"], ["Oakmont", "~60 min"], ["Lakeview", "~40 min"], ["Eastgate", "~50 min"], ["Westbrook", "~35 min"]],
    areasSection: {
        eyebrow: "Service areas",
        title: "Do we come to you?",
        text: "We cover Springfield and the suburbs around it. Here are our typical response times.",
        listTitle: "Areas we cover",
        hoursTitle: "Opening hours",
        notListed: "Not on the list? Call us, we often travel a little further.",
    },

    /* =========================================================
       CONTACT PAGE (Contact.tsx)
       ========================================================= */
    contactSection: {
        eyebrow: "Contact",
        title: "Get in touch",
        text: "Call us for anything urgent, or send a message and we’ll get back to you.",
        hoursTitle: "Opening hours",
    },

    /* =========================================================
       FOOTER (Footer.tsx)
       ========================================================= */
    footer: {
        about: "Safe, tidy electrical work for homes and small businesses.",
        linksTitle: "Quick links",
        links: [["Services", "/services"], ["How it works", "/#how"], ["Areas", "/areas-contact#areas"], ["Pricing", "/#pricing"], ["FAQ", "/#faq"], ["Contact", "/contact"]],
        hoursTitle: "Opening hours",
        contactTitle: "Contact",
    },

    /* =========================================================
       CONTACT / BOOKING EXTRAS
       ========================================================= */
    checklistSection: {
        eyebrow: "Before you call",
        title: "Emergency checklist",
        text: "Have these details ready. It helps us understand the problem and send the right help faster.",
        listTitle: "What to tell us",
        warning: "Do not try to fix electrical faults yourself. If anyone is in danger or there is a fire, call your local emergency number first.",
        tipsTitle: "General safety tips",
    },
    checklist: ["What happened and when", "Where in the property it is", "Whether any power is off", "Your name, address and best phone number"],
    guarantee: "Sample work guarantee: we will return to fix workmanship issues on completed jobs at no extra charge.",

    /* =========================================================
       FAQ (Faq.tsx)
       ========================================================= */
    faqSection: {
        eyebrow: "FAQ",
        title: "Quick answers",
        text: "Everything people usually ask before booking an electrician.",
        help: { title: "Still have a question?", text: "Talk to us directly. We’re happy to help." },
    },
    faqs: [
        ["Do you give quotes before starting?", "Yes. You get a price range first, and the final price is confirmed after the site visit (sample)."],
        ["Can you come the same day?", "Same-day slots are sometimes available for an extra fee (sample)."],
        ["Do you work on businesses?", "Yes, small commercial jobs are covered. See the Services page."],
        ["What should I do in an emergency?", "Call us straight away. Do not attempt repairs yourself."],
        ["Is there a guarantee?", "Sample guarantee on workmanship. See the Services page."],
        ["Which areas do you cover?", "See the Areas and contact page for sample response times."],
    ],
};