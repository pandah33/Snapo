import { ScrollArea } from '@/components/ui/scroll-area';
import { useTranslation } from '@/hooks/useTranslation';

const values = [
  { left: 'One clear action', right: '"it depends."' },
  { left: 'Folding when unsure', right: 'gambling to find out.' },
  { left: 'Discipline', right: 'cleverness.' },
  { left: 'Easy value', right: 'thin edges.' },
  { left: 'Stack preservation', right: 'ego.' },
];

const rules = [
  {
    num: '01',
    title: 'One hand, one action.',
    desc: 'Every spot has exactly one correct answer. No mixing, no frequencies, no "sometimes raise, sometimes call." You see a hand in a situation, you know what to do.',
  },
  {
    num: '02',
    title: 'When in doubt, fold.',
    desc: 'The single most underrated fact in poker: folding when you\'re unsure is almost always +EV. You risk nothing. You lose nothing extra. You move on to the next hand with your stack intact. The player who folds a marginal spot makes zero mistake. The player who calls is about to make several.',
  },
  {
    num: '03',
    title: 'If you have to talk yourself into it, it\'s a fold.',
    desc: 'The good hands are obvious. If you\'re spending 20 seconds convincing yourself a call is fine, your gut already gave you the answer. Trust it.',
  },
  {
    num: '04',
    title: 'You\'re not playing against pros. Stop trying to outthink them.',
    desc: 'Your opponents at \u20ac5\u201310 aren\'t balancing their ranges. They bet big when they have it. Respect that. Don\'t try to level someone who isn\'t thinking about levels.',
  },
  {
    num: '05',
    title: 'One pair rarely wins a big pot.',
    desc: 'If the pot is getting huge and all you have is top pair, you\'re almost always paying off a better hand. Big pots require big hands \u2014 on both sides.',
  },
  {
    num: '06',
    title: 'Postflop: play your range, not your hand.',
    desc: 'You opened from the button, you c-bet this board. You defended from the big blind, you check-raise this texture. Stop reinventing the wheel every hand. Trust the plan, follow the line. The decisions were made preflop \u2014 now execute them.',
  },
  {
    num: '07',
    title: 'Don\'t bluff players who love to call.',
    desc: 'At these stakes, most opponents call too much. That\'s not a problem \u2014 it\'s a gift. Value bet relentlessly, save the bluffs for when you move up.',
  },
  {
    num: '08',
    title: 'Suited doesn\'t make it good.',
    desc: 'J7s is still a bad hand. "But it was suited" is the most expensive sentence in low-stakes poker. Flush draws hit roughly 6% of the time. That\'s not a strategy.',
  },
  {
    num: '09',
    title: 'If you wouldn\'t stack off with it, don\'t build a big pot with it.',
    desc: 'Middle pair, weak draws, bottom two on a wet board \u2014 stop inflating pots with hands that crumble under pressure. Small hand, small pot.',
  },
  {
    num: '10',
    title: 'The money you save counts the same as the money you win.',
    desc: 'Every chip saved by folding a marginal spot is a chip available when you pick up aces. Protecting your stack is not passive play. It\'s winning poker.',
  },
];

const trainingParagraphs = [
  {
    bold: 'Position shapes your range.',
    text: 'Early position is tight \u2014 no dominated offsuit Broadways, no thin suited connectors that look fun but play terribly when you hit. Late position opens wider, but we still cut the "temptation hands" that feel playable and consistently cost chips.',
  },
  {
    bold: 'Stack depth changes the rules.',
    text: 'At 50bb, full ranges \u2014 open, 3-bet, and defend by position and hand strength. At 25bb, simplify hard: value 3-bets only, fewer bluffs, less flatting. At 15bb, shove or fold \u2014 no raising to 2.2x with a hand you\'re not willing to get it in with.',
  },
  {
    bold: 'Borderline hands are out.',
    text: 'When a hand sits on the border \u2014 when a coach might say "it\'s player-dependent" \u2014 we cut it. Our ranges are tighter than a solver\'s. That\'s intentional. We\'d rather leave a fraction of EV on the table than put you in a spot where you\'re guessing.',
  },
  {
    bold: 'One session a day, every day.',
    text: 'Snapo doesn\'t ask for hours of grinding. Ten hands a day \u2014 eight preflop decisions, two postflop scenarios. Enough to build pattern recognition. Enough to rewire the instincts that cost you money. Consistency beats volume.',
  },
  {
    bold: 'The mindset evolves, the discipline doesn\'t.',
    text: 'Our ranges get refined over time \u2014 hands get added, removed, adjusted. But the ten rules above don\'t change. They\'re what makes the method work.',
  },
];

const Method = () => {
  const t = useTranslation();

  return (
    <div className="min-h-[100dvh] bg-background">
      {/* Header — stays dark */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <h1 className="text-lg font-semibold text-foreground">{t.method.pageTitle}</h1>
        </div>
      </header>

      {/* Content — editorial white paper */}
      <ScrollArea className="h-[calc(100dvh-57px)]">
        <div className="bg-[#f8f7f4] min-h-[calc(100dvh-57px)]">
          <div className="max-w-[620px] mx-auto px-6 py-12 sm:py-16">

            {/* Title block */}
            <div className="text-center mb-14">
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-amber-600/80 mb-4">
                Snapo
              </p>
              <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-neutral-900 tracking-tight leading-[1.1]">
                The Snapo Method
              </h2>
              <div className="w-12 h-[2px] bg-amber-500/40 mx-auto mt-5" />
              <p className="font-mono text-[11px] text-neutral-400 mt-4 tracking-wide">
                Practical poker training for low-stake MTTs
              </p>
            </div>

            {/* Intro */}
            <div className="mb-14 text-[15px] leading-[1.75] text-neutral-600">
              <p>
                Most poker training today is built around solvers. Memorize charts, mix at frequencies, navigate endless "it depends" scenarios. The result is always the same: overloaded players making the same mistakes under pressure, hand after hand.
              </p>
              <p className="mt-5">
                Solvers are built for heads-up play against perfect opponents. Your table is neither. What actually prints money at these stakes is clear, repeatable decision-making. Snapo is built on that idea.
              </p>
            </div>

            {/* Values */}
            <section className="mb-14">
              <SectionHeading>Our Values</SectionHeading>
              <div className="space-y-3 mt-6">
                {values.map((v, i) => (
                  <div key={i} className="flex items-baseline gap-2 text-[15px]">
                    <span className="font-semibold text-neutral-900 shrink-0">{v.left}</span>
                    <span className="font-mono text-[11px] text-neutral-300 tracking-wider">over</span>
                    <span className="text-neutral-400 italic">{v.right}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 font-mono text-[10px] text-neutral-400 leading-relaxed tracking-wide">
                The items on the right matter in poker. We just know the items on the left win more money at these stakes.
              </p>
            </section>

            {/* Divider */}
            <div className="w-full h-px bg-neutral-200 mb-14" />

            {/* 10 Rules */}
            <section className="mb-14">
              <SectionHeading>The 10 Snapo Rules</SectionHeading>
              <div className="space-y-8 mt-8">
                {rules.map((rule) => (
                  <div key={rule.num} className="group">
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-[11px] text-amber-500/70 pt-[3px] shrink-0 tabular-nums tracking-tight">
                        {rule.num}
                      </span>
                      <div>
                        <h4 className="text-[15px] font-semibold text-neutral-900 leading-snug">
                          {rule.title}
                        </h4>
                        <p className="text-[14px] leading-[1.7] text-neutral-500 mt-1.5">
                          {rule.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Divider */}
            <div className="w-full h-px bg-neutral-200 mb-14" />

            {/* How Snapo Trains This */}
            <section className="mb-14">
              <SectionHeading>How Snapo Trains This</SectionHeading>
              <div className="space-y-5 mt-6">
                {trainingParagraphs.map((p, i) => (
                  <p key={i} className="text-[14px] leading-[1.75] text-neutral-600">
                    <span className="font-semibold text-neutral-900">{p.bold}</span>{' '}
                    {p.text}
                  </p>
                ))}
              </div>
            </section>

            {/* Divider */}
            <div className="w-full h-px bg-neutral-200 mb-14" />

            {/* What Snapo Is Not */}
            <section className="mb-14">
              <SectionHeading>What Snapo Is Not</SectionHeading>
              <div className="space-y-5 mt-6 text-[14px] leading-[1.75] text-neutral-600">
                <p>
                  <span className="font-semibold text-neutral-900">Snapo is not a solver.</span>{' '}
                  We don't claim the mathematically perfect action for every spot. We claim the most practical one — the one you'll actually execute correctly at 2am on the bubble.
                </p>
                <p>
                  <span className="font-semibold text-neutral-900">Snapo is not for nosebleeds.</span>{' '}
                  If you're playing €100+ against pros who exploit perfectly, you need solver work. We're built for the grinder who wants to plug leaks, build consistency, and move up.
                </p>
                <p>
                  <span className="font-semibold text-neutral-900">Snapo is not complicated.</span>{' '}
                  On purpose. Poker has a complexity problem. We're the fix.
                </p>
              </div>
            </section>

            {/* Closing */}
            <div className="pt-10 border-t border-neutral-200 text-center mb-12">
              <p className="text-[15px] text-neutral-700 font-medium leading-relaxed">
                Is the answer clear? We teach it.<br />
                Is it close? We fold.
              </p>
              <p className="font-display text-[13px] uppercase tracking-[0.2em] text-amber-600 font-bold mt-5">
                Train the decisions that actually matter.
              </p>
            </div>

            {/* Disclaimer */}
            <p className="font-mono text-[9px] text-neutral-400/70 leading-[1.6] tracking-wide">
              Disclaimer — Snapo is a training tool, not a guarantee of results. Poker involves variance, and no strategy eliminates the risk of losing. The Snapo method represents our approach to decision-making at low stakes — one we believe gives players a practical edge, but outcomes depend on many factors beyond any single method. Play responsibly.
            </p>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-display text-[13px] uppercase tracking-[0.18em] text-neutral-900 font-bold">
    {children}
  </h3>
);

export default Method;
