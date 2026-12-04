import { cn } from '@/lib/utils';
import {
  OpenRangeData,
  ShoveRangeData,
  ThreeBetSpot,
  CallVsOpenSpot,
  BBDefenseSpot,
  DecisionTreeRule,
  ThresholdTable,
  StackRange,
  FacingOpenSpot,
} from '@/data/learnContent';

// ============================================
// OPEN RANGE CARD
// ============================================

interface OpenRangeCardProps {
  stack: 50 | 25;
  data: OpenRangeData;
}

export const OpenRangeCard = ({ stack, data }: OpenRangeCardProps) => {
  const rows = [
    { label: 'Pocket Pairs', value: data.pocketPairs },
    { label: 'Ax Suited', value: data.axSuited },
    { label: 'Ax Offsuit', value: data.axOffsuit },
    { label: 'Kx Suited', value: data.kxSuited },
    { label: 'Broadway Suited', value: data.broadwaySuited },
    { label: 'Broadway Offsuit', value: data.broadwayOffsuit },
    { label: 'Suited Connectors', value: data.suitedConnectors },
    ...(data.suitedGappers ? [{ label: 'Suited Gappers', value: data.suitedGappers }] : []),
  ];

  return (
    <div className="p-4 rounded-lg bg-card border border-border space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold">{stack}bb Open</span>
        <span className="text-xs font-medium px-2 py-1 rounded bg-green-500/10 text-green-500">
          OPEN
        </span>
      </div>
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between items-start gap-2">
            <span className="text-sm text-muted-foreground shrink-0">{row.label}</span>
            <span className="text-sm font-mono text-right">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// SHOVE RANGE CARD
// ============================================

interface ShoveRangeCardProps {
  data: ShoveRangeData;
}

export const ShoveRangeCard = ({ data }: ShoveRangeCardProps) => {
  const rows = [
    { label: 'Pocket Pairs', value: data.pocketPairs },
    { label: 'Ax Suited', value: data.axSuited },
    { label: 'Ax Offsuit', value: data.axOffsuit },
    { label: 'Kx Suited', value: data.kxSuited },
    { label: 'Kx Offsuit', value: data.kxOffsuit },
    { label: 'Broadway Suited', value: data.broadwaySuited },
    { label: 'Broadway Offsuit', value: data.broadwayOffsuit },
    { label: 'Suited Connectors', value: data.suitedConnectors },
  ];

  return (
    <div className="p-4 rounded-lg bg-card border border-border space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold">15bb Shove</span>
        <span className="text-xs font-medium px-2 py-1 rounded bg-amber-500/10 text-amber-500">
          ALL-IN
        </span>
      </div>
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between items-start gap-2">
            <span className="text-sm text-muted-foreground shrink-0">{row.label}</span>
            <span className="text-sm font-mono text-right">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// 3-BET TABLE
// ============================================

interface ThreeBetTableProps {
  data: ThreeBetSpot[];
  showBluffs?: boolean;
}

export const ThreeBetTable = ({ data, showBluffs = true }: ThreeBetTableProps) => {
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-3 py-2 text-left font-medium">vs Open</th>
              <th className="px-3 py-2 text-left font-medium">Your Position</th>
              <th className="px-3 py-2 text-left font-medium">Value</th>
              {showBluffs && <th className="px-3 py-2 text-left font-medium">Bluffs</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((spot, idx) => (
              <tr key={idx} className="bg-card hover:bg-muted/30 transition-colors">
                <td className="px-3 py-2 font-medium text-primary">{spot.vsOpen}</td>
                <td className="px-3 py-2 text-muted-foreground">{spot.yourPosition}</td>
                <td className="px-3 py-2 font-mono text-green-500">{spot.valueRange}</td>
                {showBluffs && (
                  <td className="px-3 py-2 font-mono text-amber-500">{spot.bluffRange}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================
// CALL VS OPEN TABLE
// ============================================

interface CallVsOpenTableProps {
  data: CallVsOpenSpot[];
}

export const CallVsOpenTable = ({ data }: CallVsOpenTableProps) => {
  return (
    <div className="space-y-4">
      {data.map((spot, idx) => (
        <div key={idx} className="p-4 rounded-lg bg-card border border-border space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-primary">{spot.yourPosition}</span>
            <span className="text-muted-foreground">vs</span>
            <span className="font-semibold">{spot.vsOpen}</span>
          </div>
          <div className="grid gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pocket Pairs</span>
              <span className="font-mono">{spot.pocketPairs}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Broadway Suited</span>
              <span className="font-mono">{spot.broadwaySuited}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Suited Connectors</span>
              <span className="font-mono">{spot.suitedConnectors}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Suited Ax</span>
              <span className="font-mono">{spot.suitedAx}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Offsuit</span>
              <span className="font-mono">{spot.offsuit}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ============================================
// BB DEFENSE TABLE
// ============================================

interface BBDefenseTableProps {
  data: BBDefenseSpot[];
}

export const BBDefenseTable = ({ data }: BBDefenseTableProps) => {
  return (
    <div className="space-y-4">
      {data.map((spot, idx) => (
        <div key={idx} className="p-4 rounded-lg bg-card border border-border space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-primary">BB</span>
            <span className="text-muted-foreground">vs</span>
            <span className="font-semibold">{spot.vsOpen}</span>
          </div>
          <div className="grid gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pocket Pairs</span>
              <span className="font-mono">{spot.pocketPairs}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Broadway Suited</span>
              <span className="font-mono">{spot.broadwaySuited}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Broadway Offsuit</span>
              <span className="font-mono">{spot.broadwayOffsuit}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Suited Connectors</span>
              <span className="font-mono">{spot.suitedConnectors}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Suited Gappers</span>
              <span className="font-mono">{spot.suitedGappers}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Suited Ax</span>
              <span className="font-mono">{spot.suitedAx}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Offsuit Ax</span>
              <span className="font-mono">{spot.offsuitAx}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ============================================
// DECISION TREE CARD
// ============================================

interface DecisionTreeCardProps {
  data: DecisionTreeRule;
}

export const DecisionTreeCard = ({ data }: DecisionTreeCardProps) => {
  return (
    <div className="p-4 rounded-lg bg-card border border-border space-y-3">
      <h4 className="text-lg font-bold text-primary">{data.hand}</h4>
      <div className="space-y-2">
        {data.rules.map((rule, idx) => (
          <div key={idx} className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">{rule.condition}</span>
            <span className="text-muted-foreground">→</span>
            <span
              className={cn(
                'font-semibold',
                rule.action.includes('CALL') ? 'text-blue-500' : 'text-green-500'
              )}
            >
              {rule.action}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// THRESHOLD TABLE CARD
// ============================================

interface ThresholdTableCardProps {
  data: ThresholdTable;
}

export const ThresholdTableCard = ({ data }: ThresholdTableCardProps) => {
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <div className="px-4 py-3 bg-muted/50 border-b border-border">
        <h4 className="font-semibold">{data.title}</h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/30">
            <tr>
              {data.headers.map((header, idx) => (
                <th key={idx} className="px-3 py-2 text-left font-medium">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.rows.map((row, idx) => (
              <tr key={idx} className="bg-card hover:bg-muted/30 transition-colors">
                <td className="px-3 py-2 font-medium text-primary">{row.position}</td>
                {row.values.map((value, vIdx) => (
                  <td key={vIdx} className="px-3 py-2 font-mono">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================
// LEGACY COMPONENTS (for backward compatibility)
// ============================================

interface StackRangeCardProps {
  range: StackRange;
}

export const StackRangeCard = ({ range }: StackRangeCardProps) => {
  const actionLabel = range.action === 'shove' ? 'Shove' : 'Open';
  const actionColor = range.action === 'shove' ? 'text-amber-500' : 'text-green-500';

  return (
    <div className="p-3 rounded-lg bg-card border border-border space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">
          {range.stackBb}bb
        </span>
        <span className={cn('text-xs font-medium', actionColor)}>
          {actionLabel}
        </span>
      </div>
      <p className="text-sm text-muted-foreground font-mono">
        {range.range}
      </p>
      {range.note && (
        <p className="text-xs italic text-muted-foreground pt-1 border-t border-border">
          {range.note}
        </p>
      )}
    </div>
  );
};

interface FacingOpenSpotCardProps {
  spot: FacingOpenSpot;
}

export const FacingOpenSpotCard = ({ spot }: FacingOpenSpotCardProps) => {
  return (
    <div className="p-4 rounded-lg bg-card border border-border space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-primary">{spot.vsPosition}</h4>
        <span className="text-xs font-mono bg-muted px-2 py-0.5 rounded text-muted-foreground">
          {spot.sizing}
        </span>
      </div>

      <div className="space-y-2 text-sm">
        <div>
          <span className="text-green-500 font-medium">3-Bet: </span>
          <span className="text-muted-foreground font-mono">{spot.action3bet}</span>
        </div>
        <div>
          <span className="text-blue-500 font-medium">Call: </span>
          <span className="text-muted-foreground font-mono">{spot.actionCall}</span>
        </div>
      </div>

      {spot.note && (
        <p className="text-xs italic text-muted-foreground pt-2 border-t border-border">
          {spot.note}
        </p>
      )}
    </div>
  );
};
