import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useInfiniteQuery } from '@tanstack/react-query';
import { getHandHistory, type HistoryHand } from '@/lib/serverApi';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, ChevronDown, Crosshair, Target } from 'lucide-react';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 20;

type Filter = 'all' | 'mistakes';

/** Group hands by date label */
function groupByDate(hands: HistoryHand[]): { label: string; hands: HistoryHand[] }[] {
  const groups = new Map<string, HistoryHand[]>();

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  for (const hand of hands) {
    const d = new Date(hand.answeredAt);
    d.setHours(0, 0, 0, 0);

    let label: string;
    if (d.getTime() === today.getTime()) {
      label = 'Today';
    } else if (d.getTime() === yesterday.getTime()) {
      label = 'Yesterday';
    } else {
      label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    if (!groups.has(label)) groups.set(label, []);
    groups.get(label)!.push(hand);
  }

  return Array.from(groups.entries()).map(([label, hands]) => ({ label, hands }));
}

function formatAction(action: string): string {
  if (!action) return '—';
  return action.charAt(0).toUpperCase() + action.slice(1).toLowerCase();
}

const History = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [filter, setFilter] = useState<Filter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ['hand-history', user?.id, filter],
    queryFn: ({ pageParam = 0 }) => getHandHistory(pageParam, PAGE_SIZE, filter),
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce((sum, p) => sum + p.hands.length, 0);
      return loaded < lastPage.totalCount ? allPages.length : undefined;
    },
    initialPageParam: 0,
    enabled: !!user?.id,
    staleTime: 30_000,
  });

  const allHands = data?.pages.flatMap((p) => p.hands) ?? [];
  const totalCount = data?.pages[0]?.totalCount ?? 0;
  const mistakeCount = allHands.filter((h) => !h.isCorrect).length;
  const accuracy = allHands.length > 0
    ? Math.round((allHands.filter((h) => h.isCorrect).length / allHands.length) * 100)
    : 0;
  const groups = groupByDate(allHands);

  if (!loading && !user) {
    navigate('/', { replace: true });
    return null;
  }

  return (
    <div className="min-h-[100dvh] bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3">
        <div className="max-w-lg mx-auto">
          <h1 className="text-lg font-semibold text-foreground">History</h1>
        </div>
      </header>

      <div className="flex-1 max-w-lg mx-auto w-full px-4 py-4 flex flex-col gap-4">
        {/* Filter pills */}
        <div className="flex gap-2">
          {(['all', 'mistakes'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
                filter === f
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'bg-muted/40 text-muted-foreground border border-transparent hover:bg-muted/60',
              )}
            >
              {f === 'all' ? 'All' : 'Mistakes'}
            </button>
          ))}
        </div>

        {/* Stats strip */}
        {allHands.length > 0 && (
          <div className="flex gap-3">
            <StatPill label="Played" value={totalCount} />
            <StatPill label="Mistakes" value={mistakeCount} color="destructive" />
            <StatPill label="Accuracy" value={`${accuracy}%`} color="success" />
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="flex-1 flex items-center justify-center py-20">
            <div className="animate-pulse text-muted-foreground text-sm">Loading...</div>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && allHands.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-16 h-16 rounded-2xl bg-muted/30 flex items-center justify-center">
              <Target className="w-8 h-8 text-muted-foreground/50" />
            </div>
            <div className="text-center">
              <p className="text-muted-foreground font-medium">
                {filter === 'mistakes' ? 'No mistakes yet' : 'No hands played yet'}
              </p>
              <p className="text-muted-foreground/60 text-sm mt-1">
                {filter === 'mistakes'
                  ? 'Keep up the good work!'
                  : 'Start your daily training to see your history here.'}
              </p>
            </div>
            {filter === 'all' && (
              <button
                onClick={() => navigate('/training')}
                className="px-5 py-2.5 rounded-xl bg-accent/20 text-accent font-medium text-sm border border-accent/30 hover:bg-accent/30 transition-colors"
              >
                Start Training
              </button>
            )}
          </div>
        )}

        {/* Hand list grouped by date */}
        {groups.map((group) => (
          <div key={group.label}>
            <p className="text-[11px] font-semibold text-muted-foreground/70 uppercase tracking-wider mb-2">
              {group.label}
            </p>
            <div className="flex flex-col gap-2">
              {group.hands.map((hand) => (
                <HandCard
                  key={hand.id}
                  hand={hand}
                  isExpanded={expandedId === hand.id}
                  onToggle={() => setExpandedId(expandedId === hand.id ? null : hand.id)}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Load more */}
        {hasNextPage && (
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="py-3 text-sm font-medium text-primary hover:text-primary/80 transition-colors disabled:opacity-50"
          >
            {isFetchingNextPage ? 'Loading...' : 'Load more'}
          </button>
        )}
      </div>
    </div>
  );
};

// ── Sub-components ──────────────────────────

function StatPill({ label, value, color }: { label: string; value: number | string; color?: 'destructive' | 'success' }) {
  return (
    <div className="flex-1 rounded-xl bg-muted/20 border border-border/50 px-3 py-2 text-center">
      <p className={cn(
        'text-base font-bold tabular-nums',
        color === 'destructive' && 'text-destructive',
        color === 'success' && 'text-[hsl(var(--success))]',
        !color && 'text-foreground',
      )}>
        {value}
      </p>
      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{label}</p>
    </div>
  );
}

function HandCard({
  hand,
  isExpanded,
  onToggle,
}: {
  hand: HistoryHand;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      layout
      className={cn(
        'rounded-xl border transition-colors overflow-hidden',
        hand.isCorrect
          ? 'border-border/50 bg-card/50'
          : 'border-destructive/20 bg-destructive/[0.03]',
      )}
    >
      {/* Compact row */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-3.5 py-3 text-left"
      >
        {/* Result badge */}
        <div
          className={cn(
            'w-7 h-7 rounded-lg flex items-center justify-center shrink-0',
            hand.isCorrect ? 'bg-[hsl(var(--success))]/15' : 'bg-destructive/15',
          )}
        >
          {hand.isCorrect ? (
            <Check className="w-3.5 h-3.5 text-[hsl(var(--success))]" />
          ) : (
            <X className="w-3.5 h-3.5 text-destructive" />
          )}
        </div>

        {/* Hand info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-foreground">{hand.handNotation}</span>
            <span className="text-[10px] text-muted-foreground/70 uppercase tracking-wide">
              {hand.heroPos}
            </span>
            {hand.street !== 'preflop' && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary/15 text-secondary font-medium uppercase">
                {hand.street}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className={cn(
              'text-xs',
              hand.isCorrect ? 'text-muted-foreground' : 'text-destructive/80',
            )}>
              {formatAction(hand.userAction)}
            </span>
            {!hand.isCorrect && (
              <>
                <span className="text-[10px] text-muted-foreground/40">→</span>
                <span className="text-xs text-[hsl(var(--success))]">
                  {formatAction(hand.correctAction)}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Expand chevron */}
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-muted-foreground/40" />
        </motion.div>
      </button>

      {/* Expanded explanation */}
      <AnimatePresence>
        {isExpanded && hand.explanation && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-3.5 pb-3.5 pt-0">
              <div className="rounded-lg bg-muted/20 border border-border/30 p-3">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {hand.explanation}
                </p>
                <div className="flex items-center gap-3 mt-2 pt-2 border-t border-border/20">
                  <span className="text-[10px] text-muted-foreground/60">
                    {hand.spotType} · {hand.stackBb}bb
                  </span>
                  {hand.villainPos && (
                    <span className="text-[10px] text-muted-foreground/60">
                      vs {hand.villainPos}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default History;
