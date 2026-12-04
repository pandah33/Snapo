import { useState } from 'react';
import { cn } from '@/lib/utils';
import { LearnContent, type LearnTab } from '@/components/learn/LearnContent';

const tabs: { id: LearnTab; label: string }[] = [
  { id: 'open', label: 'OPEN' },
  { id: 'call', label: 'CALL vs OPEN' },
  { id: '3bet', label: '3-BET' },
  { id: 'vs3bet', label: 'vs 3-BET' },
  { id: 'quickref', label: 'QUICK REF' },
  { id: 'postflop', label: 'POSTFLOP' },
];

const Learn = () => {
  const [activeTab, setActiveTab] = useState<LearnTab>('open');

  return (
    <div className="min-h-[100dvh] bg-background">
      {/* Sticky header + tabs */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm">
        <header className="border-b border-border px-4 py-3">
          <div className="max-w-5xl mx-auto flex items-center gap-3">
            <h1 className="text-lg font-semibold flex-1">Ranges</h1>
          </div>
        </header>

        <nav className="border-b border-border">
          <div className="max-w-5xl mx-auto overflow-x-auto">
            <div className="flex gap-1.5 px-4 py-2 min-w-max">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-6 pb-20">
        <LearnContent tab={activeTab} />
      </main>
    </div>
  );
};

export default Learn;
