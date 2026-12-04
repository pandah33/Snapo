/**
 * UserStatistics Component
 *
 * Example component demonstrating how to display user statistics.
 * This shows overall stats, stats by spot type, and stats by position.
 *
 * Usage:
 * import { UserStatistics } from "@/components/UserStatistics";
 * <UserStatistics />
 */

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getUserStatistics,
  getOverallStatistics,
  getStatisticsBySpotType,
  getStatisticsByPosition
} from "@/lib/statisticsApi";
import type {
  UserStatsResponse,
  OverallStats,
  SpotTypeStats,
  PositionStats,
  StreakStats
} from "@/types/statistics";

export function UserStatistics() {
  const [stats, setStats] = useState<UserStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    setLoading(true);
    const data = await getUserStatistics();
    setStats(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-muted-foreground">Loading statistics...</p>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-muted-foreground">No statistics available yet. Start playing to track your progress!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Streak Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Activity Streaks</CardTitle>
        </CardHeader>
        <CardContent>
          <StreakDisplay streaks={stats.streaks} />
        </CardContent>
      </Card>

      {/* Overall Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <StatsDisplay stats={stats.overall} />
        </CardContent>
      </Card>

      {/* Statistics by Spot Type */}
      <Card>
        <CardHeader>
          <CardTitle>Statistics by Spot Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stats.bySpotType.length === 0 ? (
              <p className="text-sm text-muted-foreground">No spot-specific data yet</p>
            ) : (
              stats.bySpotType.map((spotStats) => (
                <div key={spotStats.spotType} className="border-b pb-4 last:border-b-0">
                  <h4 className="font-semibold mb-2">{spotStats.spotType.replace('_', ' ')}</h4>
                  <StatsDisplay stats={spotStats} />
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Statistics by Position */}
      <Card>
        <CardHeader>
          <CardTitle>Statistics by Position</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stats.byPosition.length === 0 ? (
              <p className="text-sm text-muted-foreground">No position-specific data yet</p>
            ) : (
              <PositionStatsTable positions={stats.byPosition} />
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

interface StreakDisplayProps {
  streaks: StreakStats;
}

function StreakDisplay({ streaks }: StreakDisplayProps) {
  const formatLastSessionDate = (dateStr: string | null) => {
    if (!dateStr) return "Never";
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatItem
        label="Consecutive Days"
        value={`${streaks.currentStreak} day${streaks.currentStreak !== 1 ? 's' : ''}`}
        className="text-blue-600"
      />
      <StatItem
        label="Best Consecutive Days"
        value={`${streaks.bestStreak} day${streaks.bestStreak !== 1 ? 's' : ''}`}
        className="text-purple-600"
      />
      <div className="text-center">
        <p className="text-sm text-muted-foreground">Last Activity</p>
        <p className="text-2xl font-bold">
          {formatLastSessionDate(streaks.lastSessionDate)}
        </p>
      </div>
    </div>
  );
}

interface StatsDisplayProps {
  stats: OverallStats | SpotTypeStats;
}

function StatsDisplay({ stats }: StatsDisplayProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatItem
        label="Total Attempts"
        value={stats.totalAttempts}
      />
      <StatItem
        label="Correct"
        value={stats.correctAnswers}
        className="text-green-600"
      />
      <StatItem
        label="Wrong"
        value={stats.wrongAnswers}
        className="text-red-600"
      />
      <StatItem
        label="Accuracy"
        value={`${stats.accuracyPercentage.toFixed(1)}%`}
        className={getAccuracyColor(stats.accuracyPercentage)}
      />
    </div>
  );
}

interface StatItemProps {
  label: string;
  value: string | number;
  className?: string;
}

function StatItem({ label, value, className }: StatItemProps) {
  return (
    <div className="text-center">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={`text-2xl font-bold ${className || ''}`}>{value}</p>
    </div>
  );
}

interface PositionStatsTableProps {
  positions: PositionStats[];
}

function PositionStatsTable({ positions }: PositionStatsTableProps) {
  // Group positions by spot type
  const grouped = positions.reduce((acc, pos) => {
    if (!acc[pos.spotType]) {
      acc[pos.spotType] = [];
    }
    acc[pos.spotType].push(pos);
    return acc;
  }, {} as Record<string, PositionStats[]>);

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([spotType, posStats]) => (
        <div key={spotType}>
          <h4 className="font-semibold mb-3">{spotType.replace('_', ' ')}</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="text-left py-2 px-2">Position</th>
                  <th className="text-right py-2 px-2">Attempts</th>
                  <th className="text-right py-2 px-2">Correct</th>
                  <th className="text-right py-2 px-2">Wrong</th>
                  <th className="text-right py-2 px-2">Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {posStats.map((pos) => (
                  <tr key={`${pos.position}-${pos.spotType}`} className="border-b last:border-b-0">
                    <td className="py-2 px-2 font-medium">{pos.position}</td>
                    <td className="py-2 px-2 text-right">{pos.totalAttempts}</td>
                    <td className="py-2 px-2 text-right text-green-600">{pos.correctAnswers}</td>
                    <td className="py-2 px-2 text-right text-red-600">{pos.wrongAnswers}</td>
                    <td className={`py-2 px-2 text-right font-semibold ${getAccuracyColor(pos.accuracyPercentage)}`}>
                      {pos.accuracyPercentage.toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function getAccuracyColor(accuracy: number): string {
  if (accuracy >= 80) return "text-green-600";
  if (accuracy >= 60) return "text-yellow-600";
  return "text-red-600";
}
