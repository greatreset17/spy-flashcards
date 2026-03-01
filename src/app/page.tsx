import FlashcardContainer from '@/components/FlashcardContainer';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-950 min-h-[90vh] shadow-2xl shadow-indigo-500/10 rounded-[3rem] border border-slate-900 overflow-hidden flex flex-col">
        <header className="pt-8 px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <h1 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-slate-500">
              Intelligence Flashcards // SECURE_LINE
            </h1>
          </div>
          <div className="text-[10px] font-mono text-slate-700">
            TS-2026-X
          </div>
        </header>

        <FlashcardContainer />
      </div>
    </main>
  );
}
