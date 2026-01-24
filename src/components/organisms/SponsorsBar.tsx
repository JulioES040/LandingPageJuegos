"use client";

import { sponsorsData } from "@/data";

export default function SponsorsBar() {
    const duplicatedSponsors = [...sponsorsData, ...sponsorsData, ...sponsorsData];

    return (
        <section className="py-8 bg-slate-900/50 border-y border-slate-800/30 overflow-hidden">
            <div className="relative">
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10" />

                <div className="flex animate-scroll">
                    {duplicatedSponsors.map((sponsor, index) => (
                        <div
                            key={`${sponsor.id}-${index}`}
                            className="flex-shrink-0 mx-8 md:mx-12"
                        >
                            <a
                                href={sponsor.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center px-6 py-3 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:border-slate-600/50 transition-all duration-300 group"
                            >
                                <span className="text-lg md:text-xl font-bold text-slate-400 group-hover:text-white transition-colors whitespace-nowrap">
                                    {sponsor.name}
                                </span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
        </section>
    );
}
