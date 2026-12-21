"use client";

import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import storeSettings from "@/store-settings.json";

export default function ChangelogPage() {
    // Clean mock update log variables matching your server launch setup
    const updates = [
        {
            version: "v1.0.0",
            date: "OCTOBER 2026",
            title: "OFFICIAL NETWORK LAUNCH",
            description: "Welcome to the grand opening of the RX-Gaming store network! Explore the Insanecraft and RLCraft realm profiles and official store. Live server availability is shown on the home page.",
            color: "var(--accent)"
        },
        {
            version: "v0.9.5",
            date: "SEPTEMBER 2026",
            title: "STORE BRAND TRANSFORMATION",
            description: "Completed full visual migration across all shop modules. Implemented transparent voxel logo assets, dark network theme blocks, and custom modpack banner graphics.",
            color: "var(--accent)"
        }
    ];

    return (
        <div className="min-h-screen flex flex-col font-pixel bg-page text-foreground antialiased">
            <Navbar />
            
            <main id="main-content" className="max-w-5xl mx-auto w-full px-4 py-8 space-y-8 flex-1">
                <header className="space-y-3">
                    <h1 className="page-title">Changelog</h1>
                    <p className="text-muted">Server updates and releases for {storeSettings.serverName}.</p>
                </header>
                <div className="space-y-6">
                    {updates.map((up, idx) => (
                        <div key={idx} className="panel flex flex-col gap-3">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-line pb-3 gap-2">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="font-black text-xl uppercase tracking-wide" style={{ color: up.color }}>
                                        {up.version}
                                    </span>
                                    <h2 className="text-xl font-black uppercase text-foreground tracking-wide">
                                        {up.title}
                                    </h2>
                                </div>
                                <span className="text-muted font-bold text-xs uppercase tracking-widest sm:text-right">
                                    {up.date}
                                </span>
                            </div>
                            <p className="text-muted leading-relaxed pt-1">
                                {up.description}
                            </p>
                        </div>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}
