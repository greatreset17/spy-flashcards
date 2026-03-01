'use client';

import React, { useState } from 'react';

interface SpeechButtonProps {
    text: string;
}

const SpeechButton: React.FC<SpeechButtonProps> = ({ text }) => {
    const [isPlaying, setIsPlaying] = useState(false);

    const speak = () => {
        if (!window.speechSynthesis) return;

        // Cancel existing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-GB';

        // Try to find a British voice if available
        const voices = window.speechSynthesis.getVoices();
        const gbVoice = voices.find(v => v.lang.includes('GB')) || voices.find(v => v.lang.includes('en'));
        if (gbVoice) {
            utterance.voice = gbVoice;
        }

        utterance.onstart = () => setIsPlaying(true);
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);

        window.speechSynthesis.speak(utterance);
    };

    return (
        <button
            onClick={speak}
            disabled={isPlaying}
            className={`
        flex items-center justify-center gap-2 px-6 py-3 rounded-full 
        bg-accent text-white font-bold shadow-lg shadow-accent/20
        transition-all active:scale-95 disabled:opacity-50
        min-h-[44px] cursor-pointer
      `}
        >
            <span className="text-xl">🇬🇧</span>
            <span>{isPlaying ? '再生中...' : '音声を再生'}</span>
        </button>
    );
};

export default SpeechButton;
