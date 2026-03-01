'use client';

import React, { useState } from 'react';

interface ExplanationAccordionProps {
    japanese: string;
    explanation: string;
    onOpen?: () => void;
}

const ExplanationAccordion: React.FC<ExplanationAccordionProps> = ({ japanese, explanation, onOpen }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggle = () => {
        const nextState = !isOpen;
        setIsOpen(nextState);
        if (nextState && onOpen) {
            onOpen();
        }
    };

    return (
        <div className="w-full mt-8">
            <button
                onClick={toggle}
                className={`
          w-full py-4 px-6 rounded-xl font-bold transition-all
          flex items-center justify-between border-2
          ${isOpen
                        ? 'bg-slate-800 border-slate-700 text-slate-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'}
          min-h-[44px]
        `}
            >
                <span>日本語訳と解説を見る</span>
                <svg
                    className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <div className="mt-4 p-6 bg-slate-900/50 rounded-2xl border border-slate-800 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="mb-6">
                        <h3 className="text-xs font-mono uppercase tracking-widest text-accent mb-2">Translation</h3>
                        <p className="text-lg leading-relaxed font-medium">
                            {japanese}
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-2">Intelligence Briefing</h3>
                        <p className="text-sm text-slate-400 leading-relaxed italic">
                            {explanation}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExplanationAccordion;
