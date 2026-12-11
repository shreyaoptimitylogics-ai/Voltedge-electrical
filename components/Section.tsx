export default function Section({
                                    id,
                                    eyebrow,
                                    title,
                                    tone = "light",
                                    children,
                                }: {
    id?: string;
    eyebrow?: string;
    title: string;
    tone?: "light" | "soft" | "dark";
    children: React.ReactNode;
}) {
    const styles = {
        light: { section: "bg-white text-ink", eyebrow: "text-ink/80" },
        soft: { section: "bg-slate-50 text-ink", eyebrow: "text-ink/80" },
        dark: { section: "bg-ink text-white", eyebrow: "text-white/80" },
    };
    const current = styles[tone];

    return (
        <section id={id} className={`px-4 py-14 sm:py-24 ${current.section}`}>
            <div className="mx-auto max-w-6xl">
                <header className="mb-8 max-w-3xl sm:mb-12">
                    {eyebrow && (
                        <p className={`flex items-center gap-3 text-sm font-semibold ${current.eyebrow}`}>
                            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange-400" />
                            {eyebrow}
                        </p>
                    )}
                    <h2 className="head mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
                </header>

                <div className="min-w-0">{children}</div>
            </div>
        </section>
    );
}