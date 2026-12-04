import { cn } from '@/lib/utils';
import { AlertTriangle } from 'lucide-react';
import {
  openRangesContent,
  shoveRangesContent,
  threeBetContent,
  callVsOpenContent,
  bbDefenseContent,
  quickRulesContent,
  facing3BetContent,
  postflopBtnVsBbContent,
  postflopCoreRules,
  PostflopBoardType,
} from '@/data/learnContent';

export type LearnTab = 'open' | 'call' | '3bet' | 'vs3bet' | 'quickref' | 'postflop';

interface LearnContentProps {
  tab: LearnTab;
}

// Position colors matching the cheatsheet
const posColor: Record<string, string> = {
  UTG: 'text-orange-400',
  HJ: 'text-yellow-400',
  CO: 'text-green-400',
  BTN: 'text-blue-400',
  SB: 'text-purple-400',
  BB: 'text-pink-400',
};

const isEmpty = (v: string | undefined) => !v || v === '—';

// ============================================
// SHARED TABLE HELPERS
// ============================================

const TableWrap = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-lg border border-border overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-xs">{children}</table>
    </div>
  </div>
);

const TH = ({ children }: { children: React.ReactNode }) => (
  <th className="px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-blue-400 bg-muted/50 whitespace-nowrap">
    {children}
  </th>
);

const PosCell = ({ pos }: { pos: string }) => (
  <td className={cn('px-2 py-1.5 font-bold whitespace-nowrap', posColor[pos] || '')}>
    {pos}
  </td>
);

const TD = ({ children, dim }: { children?: React.ReactNode; dim?: boolean }) => (
  <td className={cn('px-2 py-1.5', dim ? 'text-muted-foreground/50 italic' : 'font-mono')}>
    {dim ? '—' : children}
  </td>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-base font-bold text-primary border-b border-border pb-2">
    {children}
  </h2>
);

const SizingBox = ({ children }: { children: React.ReactNode }) => (
  <div className="px-3 py-2 rounded-lg bg-card border border-border flex items-center justify-between text-xs">
    <span className="text-muted-foreground">Sizing</span>
    <span className="text-green-400 font-bold">{children}</span>
  </div>
);

const InfoBox = ({ title, items }: { title: string; items: string[] }) => (
  <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
    <h4 className="font-semibold text-primary mb-2">{title}</h4>
    <ul className="space-y-1">
      {items.map((item, idx) => (
        <li key={idx} className="text-sm text-muted-foreground">• {item}</li>
      ))}
    </ul>
  </div>
);

// ============================================
// MAIN COMPONENT
// ============================================

export const LearnContent = ({ tab }: LearnContentProps) => (
  <div className="space-y-6">
    {tab === 'open' && <OpenSection />}
    {tab === 'call' && <CallSection />}
    {tab === '3bet' && <ThreeBetSection />}
    {tab === 'vs3bet' && <FacingThreeBetSection />}
    {tab === 'quickref' && <QuickRefSection />}
    {tab === 'postflop' && <PostflopSection />}
  </div>
);

// ============================================
// OPEN (RFI) SECTION
// ============================================

const OpenSection = () => (
  <>
    <SectionTitle>Open Ranges — 40bb+ (Deep)</SectionTitle>
    <SizingBox>2bb (all positions) · SB vs BB: 3.5bb</SizingBox>
    <TableWrap>
      <thead>
        <tr>
          <TH>Pos</TH><TH>Pairs</TH><TH>Ax Suited</TH><TH>Ax Off</TH>
          <TH>Kx Suited</TH><TH>Broadway S</TH><TH>Broadway O</TH><TH>SC / Gap</TH>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {openRangesContent.map(p => {
          const d = p.ranges.stack50bb;
          const sc = [d.suitedConnectors, d.suitedGappers].filter(v => v && v !== '—').join(', ') || '—';
          return (
            <tr key={p.position} className="hover:bg-muted/30">
              <PosCell pos={p.position} />
              <TD>{d.pocketPairs}</TD>
              <TD dim={isEmpty(d.axSuited)}>{d.axSuited}</TD>
              <TD dim={isEmpty(d.axOffsuit)}>{d.axOffsuit}</TD>
              <TD dim={isEmpty(d.kxSuited)}>{d.kxSuited}</TD>
              <TD dim={isEmpty(d.broadwaySuited)}>{d.broadwaySuited}</TD>
              <TD dim={isEmpty(d.broadwayOffsuit)}>{d.broadwayOffsuit}</TD>
              <TD dim={isEmpty(sc)}>{sc}</TD>
            </tr>
          );
        })}
      </tbody>
    </TableWrap>

    <SectionTitle>Open Ranges — 20–40bb (Medium)</SectionTitle>
    <SizingBox>2bb · SB vs BB: 3bb</SizingBox>
    <TableWrap>
      <thead>
        <tr>
          <TH>Pos</TH><TH>Pairs</TH><TH>Ax Suited</TH><TH>Ax Off</TH>
          <TH>Kx Suited</TH><TH>Broadway S</TH><TH>Broadway O</TH><TH>SC / Gap</TH>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {openRangesContent.map(p => {
          const d = p.ranges.stack25bb;
          const sc = [d.suitedConnectors, d.suitedGappers].filter(v => v && v !== '—').join(', ') || '—';
          return (
            <tr key={p.position} className="hover:bg-muted/30">
              <PosCell pos={p.position} />
              <TD>{d.pocketPairs}</TD>
              <TD dim={isEmpty(d.axSuited)}>{d.axSuited}</TD>
              <TD dim={isEmpty(d.axOffsuit)}>{d.axOffsuit}</TD>
              <TD dim={isEmpty(d.kxSuited)}>{d.kxSuited}</TD>
              <TD dim={isEmpty(d.broadwaySuited)}>{d.broadwaySuited}</TD>
              <TD dim={isEmpty(d.broadwayOffsuit)}>{d.broadwayOffsuit}</TD>
              <TD dim={isEmpty(sc)}>{sc}</TD>
            </tr>
          );
        })}
      </tbody>
    </TableWrap>

    <SectionTitle>Shove Ranges — &lt;20bb (Short)</SectionTitle>
    <SizingBox>ALL-IN or FOLD (no minraise)</SizingBox>
    <TableWrap>
      <thead>
        <tr>
          <TH>Pos</TH><TH>Pairs</TH><TH>Ax Suited</TH><TH>Ax Off</TH>
          <TH>Kx Suited</TH><TH>Kx Off</TH><TH>Broadway S</TH><TH>Broadway O</TH><TH>SC</TH>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {shoveRangesContent.map(p => {
          const d = p.range;
          return (
            <tr key={p.position} className="hover:bg-muted/30">
              <PosCell pos={p.position} />
              <TD>{d.pocketPairs}</TD>
              <TD dim={isEmpty(d.axSuited)}>{d.axSuited}</TD>
              <TD dim={isEmpty(d.axOffsuit)}>{d.axOffsuit}</TD>
              <TD dim={isEmpty(d.kxSuited)}>{d.kxSuited}</TD>
              <TD dim={isEmpty(d.kxOffsuit)}>{d.kxOffsuit}</TD>
              <TD dim={isEmpty(d.broadwaySuited)}>{d.broadwaySuited}</TD>
              <TD dim={isEmpty(d.broadwayOffsuit)}>{d.broadwayOffsuit}</TD>
              <TD dim={isEmpty(d.suitedConnectors)}>{d.suitedConnectors}</TD>
            </tr>
          );
        })}
      </tbody>
    </TableWrap>
  </>
);

// ============================================
// CALL vs OPEN SECTION
// ============================================

const CallSection = () => (
  <>
    <SectionTitle>Call vs Open — 40bb+</SectionTitle>
    <TableWrap>
      <thead>
        <tr>
          <TH>You</TH><TH>vs Open</TH><TH>Pairs</TH><TH>Broadway S</TH>
          <TH>SC / Gap</TH><TH>Ax Suited</TH><TH>Offsuit</TH>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {callVsOpenContent.stack50bb.map((s, i) => (
          <tr key={i} className="hover:bg-muted/30">
            <PosCell pos={s.yourPosition} />
            <TD>{s.vsOpen}</TD>
            <TD dim={isEmpty(s.pocketPairs)}>{s.pocketPairs}</TD>
            <TD dim={isEmpty(s.broadwaySuited)}>{s.broadwaySuited}</TD>
            <TD dim={isEmpty(s.suitedConnectors)}>{s.suitedConnectors}</TD>
            <TD dim={isEmpty(s.suitedAx)}>{s.suitedAx}</TD>
            <TD dim={isEmpty(s.offsuit)}>{s.offsuit}</TD>
          </tr>
        ))}
      </tbody>
    </TableWrap>

    <h3 className="text-sm font-semibold text-muted-foreground">BB Defense — 40bb+</h3>
    <BBDefenseTable data={bbDefenseContent.stack50bb} />

    <SectionTitle>Call vs Open — 20–40bb</SectionTitle>
    <TableWrap>
      <thead>
        <tr>
          <TH>You</TH><TH>vs Open</TH><TH>Pairs</TH><TH>Broadway S</TH>
          <TH>SC / Gap</TH><TH>Ax Suited</TH><TH>Offsuit</TH>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {callVsOpenContent.stack25bb.map((s, i) => (
          <tr key={i} className="hover:bg-muted/30">
            <PosCell pos={s.yourPosition} />
            <TD>{s.vsOpen}</TD>
            <TD dim={isEmpty(s.pocketPairs)}>{s.pocketPairs}</TD>
            <TD dim={isEmpty(s.broadwaySuited)}>{s.broadwaySuited}</TD>
            <TD dim={isEmpty(s.suitedConnectors)}>{s.suitedConnectors}</TD>
            <TD dim={isEmpty(s.suitedAx)}>{s.suitedAx}</TD>
            <TD dim={isEmpty(s.offsuit)}>{s.offsuit}</TD>
          </tr>
        ))}
      </tbody>
    </TableWrap>

    <h3 className="text-sm font-semibold text-muted-foreground">BB Defense — 20–40bb</h3>
    <BBDefenseTable data={bbDefenseContent.stack25bb} />

    <InfoBox
      title="No flatting at <20bb"
      items={[
        'At <20bb, if someone opens: 3-bet jam or fold',
        'SPR is too low to flat and play postflop',
      ]}
    />
  </>
);

const BBDefenseTable = ({ data }: { data: typeof bbDefenseContent.stack50bb }) => (
  <TableWrap>
    <thead>
      <tr>
        <TH>vs Open</TH><TH>Pairs</TH><TH>Broadway S</TH><TH>Broadway O</TH>
        <TH>SC</TH><TH>Gappers</TH><TH>Ax Suited</TH><TH>Ax Off</TH>
      </tr>
    </thead>
    <tbody className="divide-y divide-border">
      {data.map((s, i) => (
        <tr key={i} className="hover:bg-muted/30">
          <PosCell pos={s.vsOpen} />
          <TD dim={isEmpty(s.pocketPairs)}>{s.pocketPairs}</TD>
          <TD dim={isEmpty(s.broadwaySuited)}>{s.broadwaySuited}</TD>
          <TD dim={isEmpty(s.broadwayOffsuit)}>{s.broadwayOffsuit}</TD>
          <TD dim={isEmpty(s.suitedConnectors)}>{s.suitedConnectors}</TD>
          <TD dim={isEmpty(s.suitedGappers)}>{s.suitedGappers}</TD>
          <TD dim={isEmpty(s.suitedAx)}>{s.suitedAx}</TD>
          <TD dim={isEmpty(s.offsuitAx)}>{s.offsuitAx}</TD>
        </tr>
      ))}
    </tbody>
  </TableWrap>
);

// ============================================
// 3-BET SECTION
// ============================================

const ThreeBetSection = () => (
  <>
    <SectionTitle>3-Bet Ranges — 40bb+</SectionTitle>
    <TableWrap>
      <thead>
        <tr>
          <TH>vs Open</TH><TH>Your Pos</TH><TH>Value</TH><TH>Bluffs</TH>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {threeBetContent.stack50bb.map((s, i) => (
          <tr key={i} className="hover:bg-muted/30">
            <PosCell pos={s.vsOpen} />
            <TD>{s.yourPosition}</TD>
            <td className="px-2 py-1.5 font-mono text-green-400">{s.valueRange}</td>
            <td className={cn('px-2 py-1.5 font-mono', isEmpty(s.bluffRange) ? 'text-muted-foreground/50 italic' : 'text-amber-400')}>
              {isEmpty(s.bluffRange) ? '—' : s.bluffRange}
            </td>
          </tr>
        ))}
      </tbody>
    </TableWrap>

    <SectionTitle>3-Bet Ranges — 20–40bb</SectionTitle>
    <TableWrap>
      <thead>
        <tr>
          <TH>vs Open</TH><TH>Your Pos</TH><TH>Value</TH><TH>Bluffs</TH>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {threeBetContent.stack25bb.map((s, i) => (
          <tr key={i} className="hover:bg-muted/30">
            <PosCell pos={s.vsOpen} />
            <TD>{s.yourPosition}</TD>
            <td className="px-2 py-1.5 font-mono text-green-400">{s.valueRange}</td>
            <td className={cn('px-2 py-1.5 font-mono', isEmpty(s.bluffRange) ? 'text-muted-foreground/50 italic' : 'text-amber-400')}>
              {isEmpty(s.bluffRange) ? '—' : s.bluffRange}
            </td>
          </tr>
        ))}
      </tbody>
    </TableWrap>

    <InfoBox
      title="At <20bb, 3-bet = ALL-IN"
      items={[
        'Use the same value hands as 20–40bb 3-bet ranges',
        'No bluffs — fold equity is lower when jamming',
        'If it\'s not good enough to jam, fold it',
      ]}
    />
  </>
);

// ============================================
// FACING 3-BET SECTION
// ============================================

const FacingThreeBetSection = () => (
  <>
    <SectionTitle>Facing 3-Bet (40bb+) — In Position</SectionTitle>
    <TableWrap>
      <thead>
        <tr>
          <TH>We opened</TH><TH>3-bettor</TH>
          <th className="px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-red-400 bg-muted/50 whitespace-nowrap">4-BET</th>
          <th className="px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-green-400 bg-muted/50 whitespace-nowrap">CALL</th>
          <th className="px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400 bg-muted/50 whitespace-nowrap">FOLD</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {facing3BetContent.stack50bbIP.map((s, i) => (
          <tr key={i} className="hover:bg-muted/30">
            <PosCell pos={s.weOpened} />
            <TD>{s.threeBettor}</TD>
            <td className="px-2 py-1.5 font-mono text-red-400">{s.fourBet}</td>
            <td className="px-2 py-1.5 font-mono text-green-400">{s.call}</td>
            <td className="px-2 py-1.5 font-mono text-gray-400">{s.fold}</td>
          </tr>
        ))}
      </tbody>
    </TableWrap>

    <SectionTitle>Facing 3-Bet (40bb+) — Out of Position</SectionTitle>
    <TableWrap>
      <thead>
        <tr>
          <TH>We opened</TH><TH>3-bettor</TH>
          <th className="px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-red-400 bg-muted/50 whitespace-nowrap">4-BET</th>
          <th className="px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-green-400 bg-muted/50 whitespace-nowrap">CALL</th>
          <th className="px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400 bg-muted/50 whitespace-nowrap">FOLD</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {facing3BetContent.stack50bbOOP.map((s, i) => (
          <tr key={i} className="hover:bg-muted/30">
            <PosCell pos={s.weOpened} />
            <TD>{s.threeBettor}</TD>
            <td className="px-2 py-1.5 font-mono text-red-400">{s.fourBet}</td>
            <td className="px-2 py-1.5 font-mono text-green-400">{s.call}</td>
            <td className="px-2 py-1.5 font-mono text-gray-400">{s.fold}</td>
          </tr>
        ))}
      </tbody>
    </TableWrap>

    <SectionTitle>Facing 3-Bet (20–40bb) — Shove or Fold</SectionTitle>
    <InfoBox
      title="No calling 3-bets at 20–40bb — SPR < 1.5 postflop"
      items={[]}
    />
    <TableWrap>
      <thead>
        <tr>
          <TH>We opened</TH><TH>vs 3-bet from</TH>
          <th className="px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-red-400 bg-muted/50 whitespace-nowrap">4-BET JAM</th>
          <th className="px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400 bg-muted/50 whitespace-nowrap">FOLD</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {facing3BetContent.stack25bb.map((s, i) => (
          <tr key={i} className="hover:bg-muted/30">
            <PosCell pos={s.weOpened.split(' ')[0]} />
            <TD>{s.vsThreeBet}</TD>
            <td className="px-2 py-1.5 font-mono text-red-400">{s.jam}</td>
            <td className="px-2 py-1.5 font-mono text-gray-400">{s.fold}</td>
          </tr>
        ))}
      </tbody>
    </TableWrap>

    <InfoBox
      title="Facing 3-Bet at <20bb"
      items={[
        'You shouldn\'t be open-raising at <20bb',
        'At <20bb you\'re already shoving first in',
        'If you shoved and got called, it\'s already all-in',
      ]}
    />
  </>
);

// ============================================
// QUICK REF SECTION
// ============================================

const QuickRefSection = () => (
  <>
    <SectionTitle>Key Hand Decision Trees</SectionTitle>
    <div className="grid gap-3 sm:grid-cols-2">
      {quickRulesContent.decisionTrees.map((dt) => (
        <div key={dt.hand} className="p-3 rounded-lg bg-card border border-border border-l-4 border-l-primary">
          <h4 className="font-bold text-yellow-400 mb-2">{dt.hand}</h4>
          <div className="space-y-1.5">
            {dt.rules.map((rule, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs">
                <span className="text-muted-foreground shrink-0">{rule.condition}</span>
                <span className="text-muted-foreground shrink-0">→</span>
                <span className={cn(
                  'font-semibold',
                  rule.action.includes('CALL') && 'text-green-400',
                  rule.action.includes('3BET') && 'text-orange-400',
                  rule.action.includes('FOLD') && 'text-gray-400',
                )}>
                  {rule.action}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>

    <SectionTitle>Threshold Tables</SectionTitle>
    {quickRulesContent.thresholds.map((table) => (
      <div key={table.title} className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground">{table.title}</h3>
        <TableWrap>
          <thead>
            <tr>{table.headers.map((h) => <TH key={h}>{h}</TH>)}</tr>
          </thead>
          <tbody className="divide-y divide-border">
            {table.rows.map((row) => (
              <tr key={row.position} className="hover:bg-muted/30">
                <PosCell pos={row.position} />
                {row.values.map((v, i) => <TD key={i}>{v}</TD>)}
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </div>
    ))}

    <SectionTitle>Core Rules</SectionTitle>
    <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
      <ul className="space-y-2">
        {[
          'Never slow-play AA/KK/QQ — always 4-bet your premiums',
          'No bluff 4-bets — opponents don\'t fold enough at this level',
          'IP vs OOP is everything — call wider in position',
          'KQs is the floor — below KQs = fold to 3-bet',
          'No flat-calling 3-bets at 25bb — shove or fold',
          '22-66 = set-mine vs 3-bet from BTN only — hit set or fold',
          '77-99 = fold vs 3-bet — awkward middle zone, no clear plan',
        ].map((rule, idx) => (
          <li key={idx} className="text-sm flex items-start gap-2">
            <span className="text-primary font-bold shrink-0">→</span>
            <span>{rule}</span>
          </li>
        ))}
      </ul>
    </div>
  </>
);

// ============================================
// POSTFLOP SECTION
// ============================================

const PostflopSection = () => (
  <>
    {/* Core Philosophy */}
    <SectionTitle>Core Philosophy</SectionTitle>
    <p className="text-sm text-muted-foreground">
      Rules for low-stakes MTT postflop play. Discipline beats creativity.
    </p>
    <div className="p-4 rounded-lg bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/20">
      <ul className="space-y-2">
        {postflopCoreRules.philosophy.map((rule, idx) => (
          <li key={idx} className="text-sm flex items-start gap-2">
            <span className="text-amber-500 font-bold">→</span>
            <span>{rule}</span>
          </li>
        ))}
      </ul>
    </div>

    {/* Board Types */}
    {postflopBtnVsBbContent.map((bt) => (
      <BoardTypeBlock key={bt.id} boardType={bt} />
    ))}

    {/* Facing Aggression */}
    <SectionTitle>
      <span className="flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-red-400" />
        Facing Aggression
      </span>
    </SectionTitle>
    <p className="text-sm text-muted-foreground">
      Low-stakes aggression is guilty until proven innocent.
    </p>
    <TableWrap>
      <thead>
        <tr>
          <TH>Hand Strength</TH>
          <TH>vs Check-Raise</TH>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {postflopCoreRules.facingAggression.checkRaises.map((item, idx) => (
          <tr key={idx} className="hover:bg-muted/30">
            <TD>{item.strength}</TD>
            <td className={cn(
              'px-2 py-1.5 font-medium',
              item.action === 'Fold' ? 'text-red-400' :
              item.action === 'Continue' ? 'text-green-400' : 'text-amber-400'
            )}>
              {item.action}
            </td>
          </tr>
        ))}
      </tbody>
    </TableWrap>
    <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
      <h4 className="text-sm font-semibold mb-1 text-red-400">Key Rule</h4>
      <p className="text-sm text-muted-foreground">
        {postflopCoreRules.facingAggression.keyRule}
      </p>
    </div>

    {/* Turn & River */}
    <SectionTitle>Turn & River Rules</SectionTitle>
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="p-4 rounded-lg bg-muted/50 border border-border">
        <h4 className="text-sm font-semibold mb-2">Turn</h4>
        <ul className="space-y-1.5">
          {postflopCoreRules.turnRules.map((rule, idx) => (
            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-4 rounded-lg bg-muted/50 border border-border">
        <h4 className="text-sm font-semibold mb-2">River</h4>
        <ul className="space-y-1.5">
          {postflopCoreRules.riverRules.map((rule, idx) => (
            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </>
);

const BoardTypeBlock = ({ boardType }: { boardType: PostflopBoardType }) => {
  const favorColor = boardType.whoFavors === 'BTN' ? 'text-green-400' :
                     boardType.whoFavors === 'BB' ? 'text-red-400' : 'text-amber-400';

  return (
    <>
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-sm font-bold">{boardType.name}</h3>
          <span className={cn('text-[11px] px-2 py-0.5 rounded-full bg-muted', favorColor)}>
            {boardType.whoFavors} favored
          </span>
        </div>
        <p className="text-xs text-muted-foreground">{boardType.description}</p>
        <p className="text-xs text-muted-foreground mt-1">
          Examples: {boardType.examples.join(' | ')}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
          <h4 className="text-xs font-semibold text-green-400 mb-1">BET</h4>
          <p className="text-sm">{boardType.betStrategy}</p>
        </div>
        <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
          <h4 className="text-xs font-semibold text-blue-400 mb-1">CHECK</h4>
          <p className="text-sm">{boardType.checkStrategy}</p>
        </div>
      </div>

      <TableWrap>
        <thead>
          <tr>
            <TH>Hand</TH><TH>Board</TH><TH>Action</TH>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {boardType.hands.map((hand, idx) => (
            <tr key={idx} className="hover:bg-muted/30">
              <td className="px-2 py-1.5 font-mono text-xs whitespace-nowrap">{hand.hand}</td>
              <td className="px-2 py-1.5 font-mono text-xs whitespace-nowrap">{hand.board}</td>
              <td className="px-2 py-1.5">
                <span className={cn(
                  'font-medium text-xs',
                  hand.action === 'CHECK' ? 'text-blue-400' :
                  hand.action === 'BET → CALL' ? 'text-green-400' : 'text-amber-400'
                )}>
                  {hand.action}
                </span>
                <p className="text-[11px] text-muted-foreground mt-0.5">{hand.rule}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </>
  );
};
