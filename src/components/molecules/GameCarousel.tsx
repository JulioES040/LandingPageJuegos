"use client";

import { useState, useEffect } from "react";
import { CarouselCard } from "@/components/atoms";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface Game {
    id: string;
    name: string;
    image: string;
}

interface GameCarouselProps {
    games: Game[];
}

export default function GameCarousel({ games }: GameCarouselProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % games.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [isAutoPlaying, games.length]);

    const handlePrev = () => {
        setIsAutoPlaying(false);
        setActiveIndex((prev) => (prev - 1 + games.length) % games.length);
    };

    const handleNext = () => {
        setIsAutoPlaying(false);
        setActiveIndex((prev) => (prev + 1) % games.length);
    };

    const handleDotClick = (index: number) => {
        setIsAutoPlaying(false);
        setActiveIndex(index);
    };

    const getVisibleCards = () => {
        const total = games.length;
        const prev2 = (activeIndex - 2 + total) % total;
        const prev1 = (activeIndex - 1 + total) % total;
        const next1 = (activeIndex + 1) % total;
        const next2 = (activeIndex + 2) % total;

        return [prev2, prev1, activeIndex, next1, next2];
    };

    const visibleIndices = getVisibleCards();

    return (
        <div className="relative w-full py-12">
            <div className="relative flex items-center justify-center px-4">
                <button
                    onClick={handlePrev}
                    className="absolute left-8 z-20 p-3 bg-slate-800/80 hover:bg-slate-700 rounded-full text-white transition-colors shadow-lg"
                >
                    <FiChevronLeft className="w-6 h-6" />
                </button>

                <div className="flex items-center justify-center gap-6">
                    {visibleIndices.map((gameIndex, i) => {
                        const game = games[gameIndex];
                        const isActive = i === 2;
                        const position = i - 2;

                        return (
                            <div
                                key={`${game.id}-${i}`}
                                className="transition-all duration-500 ease-out"
                                style={{
                                    transform: `translateX(${position * 10}px) scale(${isActive ? 1 : 0.9})`,
                                    zIndex: isActive ? 10 : 5 - Math.abs(position),
                                }}
                                onClick={() => {
                                    if (!isActive) {
                                        setIsAutoPlaying(false);
                                        setActiveIndex(gameIndex);
                                    }
                                }}
                            >
                                <CarouselCard
                                    id={game.id}
                                    name={game.name}
                                    image={game.image}
                                    isActive={isActive}
                                />
                            </div>
                        );
                    })}
                </div>

                <button
                    onClick={handleNext}
                    className="absolute right-8 z-20 p-3 bg-slate-800/80 hover:bg-slate-700 rounded-full text-white transition-colors shadow-lg"
                >
                    <FiChevronRight className="w-6 h-6" />
                </button>
            </div>

            <div className="flex justify-center gap-2 mt-10">
                {games.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => handleDotClick(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${index === activeIndex
                                ? "bg-indigo-500 w-8"
                                : "bg-slate-600 w-2 hover:bg-slate-500"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
