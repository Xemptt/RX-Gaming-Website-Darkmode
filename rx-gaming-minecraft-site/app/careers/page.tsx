"use client";

import Navbar from "../../component/navbar";
import Footer from "../../component/footer";
import { useState } from "react";
import Image from "next/image";
import trophy from "@/public/trophy.png";
import storeSettings from "../../store-settings.json";
import TesterRecruitment from "@/component/tester-recruitment";

type Position = {
    id: string;
    title: string;
    requirements: string[];
    applyLink: string;
};

export default function CareersPage() {
    const [expandedPosition, setExpandedPosition] = useState<string | null>("helper");

    const positions: Position[] = [
        {
            id: "helper",
            title: "Helper",
            requirements: [
                "Minimum 15 years of age",
                "Excellent knowledge of game mechanics & game modes",
                "Working microphone & active Discord account",
                "No prior bans or infractions on the server"
            ],
            applyLink: storeSettings.careersFormLink || "#"
        },
        {
            id: "moderator",
            title: "Moderator",
            requirements: [
                "Minimum 16 years of age",
                "Previous staff experience on a Minecraft network preferred",
                "Capable of resolving player disputes and chat toxicity firmly",
                "Proactive in monitoring hacks, cheat clients, and exploit points"
            ],
            applyLink: storeSettings.careersFormLink || "#"
        },
        {
            id: "administrator",
            title: "Administrator",
            requirements: [
                "Minimum 18 years of age",
                "Proven team management or configuration control experience",
                "Advanced log analysis, plugin handling, and event coordination tracking",
                "High availability and devotion to network infrastructure operations"
            ],
            applyLink: storeSettings.careersFormLink || "#"
        }
    ];

    const togglePosition = (id: string) => {
        setExpandedPosition(expandedPosition === id ? null : id);
    };

    return <div className="min-h-screen flex flex-col">
        <Navbar />
        <main id="main-content" className="max-w-6xl mx-auto w-full px-4 py-8 flex-1 space-y-8">
            <header className="flex items-center justify-between gap-3">
                <div className="space-y-3">
                    <h1 className="page-title">Careers</h1>
                    <p className="text-muted">Join the {storeSettings.serverName} team as a tester or staff member.</p>
                </div>
                <Image src={trophy} sizes="96px" alt="" className="w-16 sm:w-24 object-contain" />
            </header>
            <TesterRecruitment />
            <section className="space-y-4">
                <h2 className="section-title">Staff positions</h2>
                {positions.map(pos => {
                    const isOpen = expandedPosition === pos.id;
                    return <div key={pos.id} className="frame">
                        <h3>
                            <button type="button" onClick={() => togglePosition(pos.id)}
                                aria-expanded={isOpen} aria-controls={`position-${pos.id}`}
                                aria-label={`${isOpen ? "Close" : "Open"} ${pos.title} requirements`}
                                className="w-full p-4 sm:px-6 sm:py-5 flex items-center justify-between gap-2 text-left font-bold text-lg hover:bg-surface-hover">
                                {pos.title}
                                <span aria-hidden="true" className="text-accent">{isOpen ? "−" : "+"}</span>
                            </button>
                        </h3>
                        <div id={`position-${pos.id}`} hidden={!isOpen} className="p-4 sm:p-6 space-y-5 border-t border-line">
                            <ul className="list-disc marker:text-accent pl-5 text-muted space-y-2">
                                {pos.requirements.map(req => <li key={req}>{req}</li>)}
                            </ul>
                            <a href={pos.applyLink} target="_blank" rel="noopener noreferrer" className="action-button">
                                Apply for {pos.title} ↗
                            </a>
                        </div>
                    </div>;
                })}
            </section>
        </main>
        <Footer />
    </div>;
}
