'use client';

import React, { useState, useMemo } from 'react';
import { flashcards } from '@/data/flashcards';
import SpeechButton from './SpeechButton';
import ExplanationAccordion from './ExplanationAccordion';

const FlashcardContainer: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showNextButton, setShowNextButton] = useState(false);
    const [viewMode, setViewMode] = useState<'card' | 'list'>('card');

    const currentCard = flashcards[currentIndex];

    const handleNext = () => {
        const nextIndex = (currentIndex + 1) % flashcards.length;
        setCurrentIndex(nextIndex);
        setShowNextButton(false);
    };

    const handlePrev = () => {
        const prevIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
        setCurrentIndex(prevIndex);
        setShowNextButton(false);
    };

    const handleRandom = () => {
        let nextIndex;
        do {
            nextIndex = Math.floor(Math.random() * flashcards.length);
        } while (nextIndex === currentIndex);
        setCurrentIndex(nextIndex);
        setShowNextButton(false);
    };

    const handleOpenExplanation = () => {
        setShowNextButton(true);
    };

    const selectCard = (index: number) => {
        setCurrentIndex(index);
        setViewMode('card');
        setShowNextButton(false);
    };

    if (viewMode === 'list') {
        return (
            <div className="flex-1 flex flex-col p-6 animate-in fade-in duration-500 overflow-hidden relative">
                <header className="mb-6 flex justify-between items-center relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-14 bg-slate-800 rounded border border-slate-700 overflow-hidden">
                            <img src="/images/poster.jpg" alt="Poster" className="w-full h-full object-cover opacity-80" />
                        </div>
                        <h2 className="text-xl font-bold font-mono text-slate-300 tracking-tighter">MISSION_DIRECTORY</h2>
                    </div>
                    <button
                        onClick={() => setViewMode('card')}
                        className="text-xs font-mono text-accent border border-accent/30 px-3 py-1 rounded-full hover:bg-accent/10 transition-colors"
                    >
                        [ CLOSE_X ]
                    </button>
                </header>
                <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar relative z-10">
                    {flashcards.map((card, i) => (
                        <button
                            key={card.id}
                            onClick={() => selectCard(i)}
                            className={`
                w-full text-left p-4 rounded-xl border transition-all text-sm
                ${i === currentIndex
                                    ? 'bg-accent/10 border-accent/50 text-white'
                                    : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'}
              `}
                        >
                            <div className="flex gap-3">
                                <span className="font-mono text-accent opacity-70">#{String(card.id).padStart(2, '0')}</span>
                                <span className="truncate">{card.english}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full py-8 px-6 max-w-md mx-auto relative overflow-hidden">
            {/* Background Watermark Image */}
            <div
                className="absolute inset-0 opacity-[0.12] pointer-events-none grayscale contrast-125"
                style={{
                    backgroundImage: 'url(/images/poster.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            />

            {/* Top Navigation Bar */}
            <div className="flex justify-between items-center mb-6 relative z-10">
                <div className="flex gap-4 items-center">
                    <button
                        onClick={() => setViewMode('list')}
                        className="flex items-center gap-2 group"
                    >
                        <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-slate-600 transition-colors">
                            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 tracking-wider">DIRECTORY</span>
                    </button>

                    <button
                        onClick={() => selectCard(0)}
                        className="flex items-center gap-2 group"
                    >
                        <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-slate-600 transition-colors">
                            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 tracking-wider">HOME</span>
                    </button>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={handleRandom}
                        className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-accent/50 transition-colors group"
                        title="Random Mission"
                    >
                        <svg className="w-4 h-4 text-slate-400 group-hover:text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Progress Indicator (Interactive Solid Bar) */}
            <div
                className="relative h-2 w-full bg-slate-900 rounded-full mb-8 cursor-pointer group overflow-hidden"
                onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const percentage = x / rect.width;
                    const index = Math.min(
                        Math.floor(percentage * flashcards.length),
                        flashcards.length - 1
                    );
                    selectCard(index);
                }}
            >
                {/* Background Progress */}
                <div
                    className="absolute top-0 left-0 h-full bg-slate-800 transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / flashcards.length) * 100}%` }}
                />
                {/* Active Segment Highlight */}
                <div
                    className="absolute top-0 left-0 h-full bg-accent shadow-[0_0_10px_rgba(239,68,68,0.5)] transition-all duration-300"
                    style={{
                        width: `${(1 / flashcards.length) * 100}%`,
                        left: `${(currentIndex / flashcards.length) * 100}%`
                    }}
                />

                {/* Hover indicator (Mobile-friendly hint) */}
                <div className="absolute inset-0 flex items-center justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <span className="text-[8px] font-mono text-slate-500">START</span>
                    <span className="text-[8px] font-mono text-slate-500">END</span>
                </div>
            </div>

            {/* Main Card */}
            <div className="flex-1 flex flex-col justify-center items-center text-center">
                <div className="w-full mb-8">
                    <div className="relative bg-slate-950 border border-slate-800 p-8 rounded-3xl shadow-2xl min-h-[180px] flex items-center justify-center">
                        {/* Mission Badge */}
                        <div className="absolute top-4 left-4 text-[10px] font-mono text-slate-600 flex items-center gap-1">
                            <span className="text-accent underline">OBJ:</span> {String(currentIndex + 1).padStart(2, '0')}/{flashcards.length}
                        </div>

                        <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-100 font-mono italic">
                            "{currentCard.english}"
                        </h2>
                    </div>
                </div>

                <div className="flex flex-col gap-6 items-center">
                    <SpeechButton text={currentCard.english} />

                    <div className="flex items-center gap-4">
                        <button
                            onClick={handlePrev}
                            className="text-xs font-mono text-slate-500 hover:text-white transition-colors flex items-center gap-1"
                        >
                            ← PREV
                        </button>
                        <div className="w-1 h-1 bg-slate-800 rounded-full" />
                        <button
                            onClick={handleNext}
                            className="text-xs font-mono text-slate-500 hover:text-white transition-colors flex items-center gap-1"
                        >
                            SKIP →
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Controls */}
            <div className="mt-auto space-y-4 pb-4">
                <ExplanationAccordion
                    japanese={currentCard.japanese}
                    explanation={currentCard.explanation}
                    onOpen={handleOpenExplanation}
                    key={`acc-${currentIndex}`}
                />

                {showNextButton && (
                    <button
                        onClick={handleNext}
                        className="w-full py-5 px-6 bg-white text-slate-900 rounded-xl font-black text-lg uppercase tracking-widest shadow-xl active:scale-[0.98] transition-all animate-in slide-in-from-bottom-4 duration-500"
                    >
                        {currentIndex === flashcards.length - 1 ? 'Start Over' : 'Next Mission →'}
                    </button>
                )}
            </div>

            {/* Subtle Background Elements */}
            <div className="fixed top-0 left-0 w-full h-[30vh] bg-gradient-to-b from-slate-900/20 to-transparent pointer-events-none" />
        </div>
    );
};

export default FlashcardContainer;
