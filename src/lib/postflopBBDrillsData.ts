/**
 * Postflop BB vs BTN Drill Data - 500 Scenarios
 * Auto-generated from POSTFLOP_BB_VS_BTN_500_DRILLS.md
 *
 * DO NOT EDIT MANUALLY - regenerate with: node scripts/parse-postflop-bb-drills.js
 */

import type { PostflopDrill } from './postflopDrills';

/**
 * All 500 BB vs BTN postflop drill scenarios
 */
export const POSTFLOP_BB_DRILLS_500: PostflopDrill[] = [
  {
    "id": "drill-e001",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "7h"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on a dry A-high board — raise for value.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e002",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "8c"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on K-high dry — check-raise for value.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e003",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "7h"
    ],
    "boardCards": [
      "Qs",
      "7d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on Q-high dry — raise against BTN's wide c-bet.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e004",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "3h"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair (aces and threes) on a dry board.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e005",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "2d"
    ],
    "boardCards": [
      "Kh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on K-high dry board — value raise.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e006",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "8s"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair (queens and eights) — raise for value.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e007",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "9c"
    ],
    "boardCards": [
      "As",
      "9d",
      "4h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on A-high dry — strong value hand.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e008",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Ts"
    ],
    "boardCards": [
      "Kh",
      "Td",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on K-high board — raise for value.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e009",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 33,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "2d"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair (aces and deuces) on a dry board.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e010",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "9c"
    ],
    "boardCards": [
      "Qs",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on Q-high dry — value raise.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e011",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "7s"
    ],
    "boardCards": [
      "Kh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on a dry K-high board.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e012",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 38,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "8d"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair (aces and eights) — raise for value.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e013",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "3s"
    ],
    "boardCards": [
      "Ks",
      "8s",
      "3d"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "NFD + bottom pair + overcard — monster combo draw.",
    "rule": "NFD + pair = check-raise on high dry boards."
  },
  {
    "id": "drill-e014",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "4s"
    ],
    "boardCards": [
      "Qs",
      "7s",
      "4d"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "NFD + bottom pair + overcard A — strong combo.",
    "rule": "NFD + pair = check-raise on high dry boards."
  },
  {
    "id": "drill-e015",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "2h"
    ],
    "boardCards": [
      "Kh",
      "7h",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "NFD + bottom pair + overcard — monster combo draw.",
    "rule": "NFD + pair = check-raise on high dry boards."
  },
  {
    "id": "drill-e016",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "9c"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair ace with 9 kicker — calls once on a dry board.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e017",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Tc"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair with T kicker — any kicker is good enough to call once.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e018",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "5h"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair with weak kicker — still calls once on a dry board.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e019",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Jd"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair with J kicker on A-high dry.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e020",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "9c"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair king, 9 kicker — calls one street.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e021",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Tc"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair K with T kicker — defends against c-bet.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e022",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "9c"
    ],
    "boardCards": [
      "Kh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair K on a dry board — easy call.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e023",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 33,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "5s"
    ],
    "boardCards": [
      "Kh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair K with weak kicker — still calls once.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e024",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "9c"
    ],
    "boardCards": [
      "Qs",
      "7d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair Q with 9 kicker — defends one street.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e025",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Tc"
    ],
    "boardCards": [
      "Qs",
      "7d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair Q with T kicker on a dry board.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e026",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Tc"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair Q on dry board — call one street.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e027",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 33,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "5s"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair with weak kicker — weak kicker doesn't matter on dry boards.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e028",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Tc"
    ],
    "boardCards": [
      "As",
      "9d",
      "4h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair A with T kicker — comfortable call.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e029",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "8c"
    ],
    "boardCards": [
      "As",
      "9d",
      "4h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair with 8 kicker — even bad kickers call once.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e030",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jd"
    ],
    "boardCards": [
      "Ks",
      "9h",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair K, J kicker — standard defend.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e031",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "6h"
    ],
    "boardCards": [
      "Ks",
      "9h",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair K with weak kicker — still a call.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e032",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Jd"
    ],
    "boardCards": [
      "Qs",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair Q, J kicker — standard call.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e033",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "6h"
    ],
    "boardCards": [
      "Qs",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair Q, weak kicker — calls once.",
    "rule": "Top pair any kicker = check-call on high dry boards."
  },
  {
    "id": "drill-e034",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (7s) on A-high dry — calls once, folds to turn bet.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e035",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "7d"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (8s) on A-high — one street of defense.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e036",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "7h"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (8s) on K-high dry.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e037",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8c",
      "6c"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (8s) with weak kicker — still calls once.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e038",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7s",
      "6s"
    ],
    "boardCards": [
      "Kh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (7s) on K-high dry board.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e039",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "Qs",
      "7d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (7s) on Q-high dry.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e040",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "7s"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (8s) on Q-high dry board.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e041",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "As",
      "9d",
      "4h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (9s) on A-high — calls once.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e042",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "8d"
    ],
    "boardCards": [
      "Ks",
      "9h",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (9s) on K-high dry.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e043",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "Qs",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (9s) on Q-high dry.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e044",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "7s"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Set of 7s on A-high dry — check-call, don't raise on BTN-favored texture.",
    "rule": "Sets = check-call on high dry boards — keep bluffs in."
  },
  {
    "id": "drill-e045",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "8c"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Set of 8s on K-high dry — don't bloat the pot OOP.",
    "rule": "Sets = check-call on high dry boards — keep bluffs in."
  },
  {
    "id": "drill-e046",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "7s"
    ],
    "boardCards": [
      "Qs",
      "7d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Set of 7s on Q-high dry — strong but passive approach.",
    "rule": "Sets = check-call on high dry boards — keep bluffs in."
  },
  {
    "id": "drill-e047",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3d",
      "3s"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom set on A-high — check-call, let BTN keep betting.",
    "rule": "Sets = check-call on high dry boards — keep bluffs in."
  },
  {
    "id": "drill-e048",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2d",
      "2s"
    ],
    "boardCards": [
      "Kh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom set on K-high — passive but strong.",
    "rule": "Sets = check-call on high dry boards — keep bluffs in."
  },
  {
    "id": "drill-e049",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2d",
      "2s"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom set on Q-high — check-call keeps BTN betting.",
    "rule": "Sets = check-call on high dry boards — keep bluffs in."
  },
  {
    "id": "drill-e050",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9c"
    ],
    "boardCards": [
      "As",
      "9d",
      "4h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Set of 9s on A-high — strong hand, passive line.",
    "rule": "Sets = check-call on high dry boards — keep bluffs in."
  },
  {
    "id": "drill-e051",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "4s"
    ],
    "boardCards": [
      "Ks",
      "9h",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom set on K-high dry board.",
    "rule": "Sets = check-call on high dry boards — keep bluffs in."
  },
  {
    "id": "drill-e052",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "9s"
    ],
    "boardCards": [
      "As",
      "7s",
      "2d"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "K-high flush draw on A-high two-tone — 9 outs is 9 outs.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-e053",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "6s"
    ],
    "boardCards": [
      "As",
      "7s",
      "2d"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Low flush draw on A-high — still calls with 9 outs.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-e054",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "5s"
    ],
    "boardCards": [
      "Ks",
      "8s",
      "3d"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "NFD (A-high) on K-high board — easy call.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-e055",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9s"
    ],
    "boardCards": [
      "Ks",
      "8s",
      "3d"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw (T-high) on K-high — 9 outs, call.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-e056",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "9s"
    ],
    "boardCards": [
      "Qs",
      "7s",
      "4d"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "NFD on Q-high board — easy call with 9 outs.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-e057",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Js",
      "8s"
    ],
    "boardCards": [
      "Qs",
      "7s",
      "4d"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw (J-high) on Q-high — any FD calls.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-e058",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "5h"
    ],
    "boardCards": [
      "Ah",
      "9h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "K-high flush draw on A-high two-tone.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-e059",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Th"
    ],
    "boardCards": [
      "Kh",
      "7h",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "NFD (A-high) on K-high two-tone board.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-e060",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "4h"
    ],
    "boardCards": [
      "Qh",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Low flush draw on Q-high — 9 outs justifies a call.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-e061",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "9h"
    ],
    "boardCards": [
      "Kh",
      "7h",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "J-high flush draw on K-high two-tone.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-e062",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "8h"
    ],
    "boardCards": [
      "As",
      "Td",
      "9c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD on A-high board (J-T-9-8, need Q or 7).",
    "rule": "OESD = check-call once on the flop."
  },
  {
    "id": "drill-e063",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "8h"
    ],
    "boardCards": [
      "Ks",
      "Td",
      "9c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD on K-high (J-T-9-8, need Q or 7).",
    "rule": "OESD = check-call once on the flop."
  },
  {
    "id": "drill-e064",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "7h"
    ],
    "boardCards": [
      "Qs",
      "Td",
      "9c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD on Q-high board (T-9-8-7, need J or 6).",
    "rule": "OESD = check-call once on the flop."
  },
  {
    "id": "drill-e065",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "Ts"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD on A-high (Q-J-T, need K or 9).",
    "rule": "OESD = check-call once on the flop."
  },
  {
    "id": "drill-e066",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Kh"
    ],
    "boardCards": [
      "Qs",
      "7d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "KK overpair on Q-high — check-call, don't raise.",
    "rule": "Overpairs = check-call on BTN-favored textures."
  },
  {
    "id": "drill-e067",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kc"
    ],
    "boardCards": [
      "Qs",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "KK overpair on Q-high dry board.",
    "rule": "Overpairs = check-call on BTN-favored textures."
  },
  {
    "id": "drill-e068",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Kd"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "KK overpair — passive approach OOP on BTN-favored board.",
    "rule": "Overpairs = check-call on BTN-favored textures."
  },
  {
    "id": "drill-e069",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ac"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AA overpair on K-high — even aces just call on dry boards.",
    "rule": "Overpairs = check-call on BTN-favored textures."
  },
  {
    "id": "drill-e070",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "7s"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Second pair (7s) with K kicker on A-high dry — calls once.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e071",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "8h"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Second pair (8s) with J kicker on K-high.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e072",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Tc"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Second pair (Js) with T kicker on A-high.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e073",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9s"
    ],
    "boardCards": [
      "Kh",
      "Td",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Second pair (Ts) on K-high dry board.",
    "rule": "Middle pair = check-call once, fold to second barrel."
  },
  {
    "id": "drill-e074",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "7s"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on A-high dry — strong value.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e075",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "3d"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on K-high dry — raise for value.",
    "rule": "Two pair+ = check-raise on high dry boards."
  },
  {
    "id": "drill-e076",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2d",
      "5d"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair (2s) on A-high — too weak to defend.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e077",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3d",
      "5d"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair (3s) on A-high — not worth defending.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e078",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3d",
      "5d"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair on K-high — fold even against small c-bet.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e079",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2s",
      "5s"
    ],
    "boardCards": [
      "Kh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair on K-high dry — no equity.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e080",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3d",
      "5d"
    ],
    "boardCards": [
      "Qs",
      "7d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair on Q-high — too weak.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e081",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2d",
      "4d"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair on Q-high — not worth a call.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e082",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "6d"
    ],
    "boardCards": [
      "As",
      "9d",
      "4h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair (4s) on A-high — fold.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e083",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "6d"
    ],
    "boardCards": [
      "Ks",
      "9h",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair on K-high dry — fold.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e084",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3d",
      "5d"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair on A-high — no equity to continue.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e085",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "3d"
    ],
    "boardCards": [
      "Kh",
      "Td",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair on K-high — fold even against 1/3 pot.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e086",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "6d"
    ],
    "boardCards": [
      "Qs",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair on Q-high dry — fold.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e087",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2h",
      "4h"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bottom pair with BDFD — still too weak to continue.",
    "rule": "Bottom pair = check-fold on high dry boards."
  },
  {
    "id": "drill-e088",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "4d"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot to the wheel (need 3) — only 4 outs.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e089",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5c",
      "4c"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot to the wheel (need 2) — not enough equity.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e090",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5c",
      "3c"
    ],
    "boardCards": [
      "As",
      "9d",
      "4h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot to the wheel — fold, don't chase 4 outs.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e091",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "3h"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot to the wheel (need 4) — too few outs.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e092",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "9c"
    ],
    "boardCards": [
      "Ks",
      "Td",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot (need Q for K-Q-J-T) — only 4 outs, no pair.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e093",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Tc"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot (need 9 for Q-J-T-9-8) — bare draw, fold.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e094",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Tc"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot (need K for A-K-Q-J-T) — bare draw, fold.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e095",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Jd"
    ],
    "boardCards": [
      "Ks",
      "9h",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot (need T for K-Q-J-T-9) — not enough equity.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e096",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "7h"
    ],
    "boardCards": [
      "As",
      "Td",
      "9c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot (need J for Q-J-T-9) — bare draw, fold.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e097",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Tc"
    ],
    "boardCards": [
      "Qs",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot (need 8 or K) — no pair, fold.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e098",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Jd"
    ],
    "boardCards": [
      "Kh",
      "Td",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot (need 9 or A) — bare draw without pair.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e099",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6d",
      "4d"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Gutshot (need 5 for 3-4-5-6) — fold, don't chase.",
    "rule": "Bare gutshots = check-fold, only 4 outs."
  },
  {
    "id": "drill-e100",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "5s"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD in spades — not enough outs to continue.",
    "rule": "Bare BDFD = check-fold, too few outs."
  },
  {
    "id": "drill-e101",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "4d"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD in diamonds — fold.",
    "rule": "Bare BDFD = check-fold, too few outs."
  },
  {
    "id": "drill-e102",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9c",
      "5c"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD in clubs — not enough equity.",
    "rule": "Bare BDFD = check-fold, too few outs."
  },
  {
    "id": "drill-e103",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "4h"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD in hearts — fold.",
    "rule": "Bare BDFD = check-fold, too few outs."
  },
  {
    "id": "drill-e104",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "4d"
    ],
    "boardCards": [
      "Kh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — no pair, no real draw.",
    "rule": "Bare BDFD = check-fold, too few outs."
  },
  {
    "id": "drill-e105",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "5d"
    ],
    "boardCards": [
      "Qs",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — fold to any c-bet.",
    "rule": "Bare BDFD = check-fold, too few outs."
  },
  {
    "id": "drill-e106",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "2h"
    ],
    "boardCards": [
      "As",
      "9d",
      "4h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — no pair, no equity.",
    "rule": "Bare BDFD = check-fold, too few outs."
  },
  {
    "id": "drill-e107",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "6h"
    ],
    "boardCards": [
      "Ks",
      "9h",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — fold without hesitation.",
    "rule": "Bare BDFD = check-fold, too few outs."
  },
  {
    "id": "drill-e108",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9c",
      "5c"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — no equity to continue.",
    "rule": "Bare BDFD = check-fold, too few outs."
  },
  {
    "id": "drill-e109",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "3d"
    ],
    "boardCards": [
      "Kh",
      "Td",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — fold.",
    "rule": "Bare BDFD = check-fold, too few outs."
  },
  {
    "id": "drill-e110",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jh"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired overcards — no draw, no equity to call.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e111",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "6c"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold to any c-bet.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e112",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "6d"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e113",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "6d"
    ],
    "boardCards": [
      "As",
      "8h",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired no-draw on A-high — clear fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e114",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "5c"
    ],
    "boardCards": [
      "Kh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired no-draw — no reason to continue.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e115",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "5h"
    ],
    "boardCards": [
      "Qs",
      "7d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e116",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "6c"
    ],
    "boardCards": [
      "As",
      "9d",
      "4h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — clear fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e117",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "6d"
    ],
    "boardCards": [
      "Ks",
      "9h",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e118",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "6c"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired on A-high — no equity, fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e119",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "4c"
    ],
    "boardCards": [
      "Kh",
      "Td",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e120",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "6d"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired air — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e121",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "6h"
    ],
    "boardCards": [
      "Qs",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired no-draw — fold to c-bet.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e122",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "5h"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired with BDFD — still fold, not enough equity.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e123",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 33,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "4h"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Complete air — fold immediately.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e124",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "5d"
    ],
    "boardCards": [
      "Ks",
      "8d",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-e125",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "4d"
    ],
    "boardCards": [
      "Kh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a high, dry board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Complete air on K-high dry — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f001",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "5h"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on low board — BB has range advantage, raise.",
    "rule": "Two pair = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f002",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "5s"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on low board — raise for value.",
    "rule": "Two pair = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f003",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "6c"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on low board — punish BTN's stab.",
    "rule": "Two pair = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f004",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "4h"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on a low board — raise.",
    "rule": "Two pair = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f005",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "4c"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on low board — BB connects better.",
    "rule": "Two pair = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f006",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "6h"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on low board — strong value raise.",
    "rule": "Two pair = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f007",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "3d"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Two pair on low board — raise for value.",
    "rule": "Two pair = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f008",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5d"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Set of 5s on low board — check-raise, BB has range advantage.",
    "rule": "Sets = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f009",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "9c"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Top set on low board — raise for value.",
    "rule": "Sets = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f010",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "6c"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Set of 6s on low board — check-raise.",
    "rule": "Sets = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f011",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4d"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Set of 4s on low board — raise.",
    "rule": "Sets = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f012",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2d",
      "2s"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Bottom set on low board — still a monster, raise.",
    "rule": "Sets = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f013",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3d",
      "3h"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Bottom set on low board — check-raise.",
    "rule": "Sets = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f014",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5s"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Set of 5s — raise on BB-favored texture.",
    "rule": "Sets = check-raise on low disconnected boards."
  },
  {
    "id": "drill-f015",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "6s"
    ],
    "boardCards": [
      "8s",
      "5s",
      "2d"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "NFD + gutshot — strong combo draw, raise.",
    "rule": "Strong combo draws (FD + pair/OESD) = check-raise."
  },
  {
    "id": "drill-f016",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "3h"
    ],
    "boardCards": [
      "9h",
      "5h",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "NFD + gutshot to wheel — strong combo, raise.",
    "rule": "Strong combo draws (FD + pair/OESD) = check-raise."
  },
  {
    "id": "drill-f017",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "4s"
    ],
    "boardCards": [
      "Ts",
      "6s",
      "2d"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "NFD + overcard — strong combo draw.",
    "rule": "Strong combo draws (FD + pair/OESD) = check-raise."
  },
  {
    "id": "drill-f018",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "2s"
    ],
    "boardCards": [
      "8s",
      "5s",
      "2d"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "NFD + bottom pair — strong combo, check-raise.",
    "rule": "Strong combo draws (FD + pair/OESD) = check-raise."
  },
  {
    "id": "drill-f019",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "5c"
    ],
    "boardCards": [
      "9h",
      "5h",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "NFD + middle pair — strong combo draw.",
    "rule": "Strong combo draws (FD + pair/OESD) = check-raise."
  },
  {
    "id": "drill-f020",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "7s"
    ],
    "boardCards": [
      "Ts",
      "6s",
      "2d"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "NFD + gutshot — strong combo draw, raise.",
    "rule": "Strong combo draws (FD + pair/OESD) = check-raise."
  },
  {
    "id": "drill-f021",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Tc"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) on low board — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f022",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jc"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on low board — easy call.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f023",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "Tc"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) on low board — calls one street.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f024",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Jc"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on low board — standard call.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f025",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Js"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on T-high low — calls.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f026",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Tc"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) on low board — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f027",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "9c"
    ],
    "boardCards": [
      "7s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (99) on low board — easy call.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f028",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 33,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "Tc"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) — BB's pairs are live on these textures.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f029",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "7h"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (8s) on low board — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f030",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9c",
      "8c"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (9s) on low board — standard call.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f031",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "9h"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (Ts) on low board — easy call.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f032",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (7s) on low board — calls one street.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f033",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8c",
      "6c"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (8s) with weak kicker — still calls.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f034",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "7h"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (9s) on low board — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f035",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "8h"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (Ts) on low board — standard call.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f036",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "5h"
    ],
    "boardCards": [
      "7s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (7s) on low board — calls.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f037",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (8s) with overcard kicker — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f038",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "9d"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (9s) with T kicker — standard call.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f039",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "5h"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (5s) on low board — BB's pairs are live here.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f040",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "5h"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (5s) on low board — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f041",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "6h"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (6s) on T-high low — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f042",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "4h"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (4s) on low board — calls one street.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f043",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "4c"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (4s) on low board — calls.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f044",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (6s) on low board — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f045",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "5h"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (5s) on T-high low — calls.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f046",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "3h"
    ],
    "boardCards": [
      "7s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (3s) on low board — BB's pairs have equity.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f047",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7d",
      "5c"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (5s) with 7 kicker — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f048",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "5h"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair with overcard kicker — calls one street.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f049",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "2h"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (2s) on low board — even bottom pair calls once here.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f050",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "2d"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (2s) on low board — BB's pairs are live.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f051",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3h",
      "2h"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (2s) on low board — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f052",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "2h"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (2s) — even this calls once on low textures.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f053",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "2d"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (2s) — BB connects better on low boards.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f054",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "3h"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (3s) on low board — calls once.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f055",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "3d"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (3s) on low board — calls one street.",
    "rule": "Any pair = check-call on low disconnected boards."
  },
  {
    "id": "drill-f056",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (5-6-7-8, need 4 or 9) — calls once.",
    "rule": "OESD = check-call on the flop."
  },
  {
    "id": "drill-f057",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "3h"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (2-3-4-5, need A or 6) — calls once.",
    "rule": "OESD = check-call on the flop."
  },
  {
    "id": "drill-f058",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "7h"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (6-7-8, need 5 or 9) — calls on the flop.",
    "rule": "OESD = check-call on the flop."
  },
  {
    "id": "drill-f059",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "5h"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (4-5-6-7, need 3 or 8) — calls once.",
    "rule": "OESD = check-call on the flop."
  },
  {
    "id": "drill-f060",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6d",
      "5d"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (need 3 or 7) — calls on the flop.",
    "rule": "OESD = check-call on the flop."
  },
  {
    "id": "drill-f061",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "4h"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (3-4-5-6, need 2 or 7) — calls once.",
    "rule": "OESD = check-call on the flop."
  },
  {
    "id": "drill-f062",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7d",
      "6d"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (need 4 or 8) — calls on the flop.",
    "rule": "OESD = check-call on the flop."
  },
  {
    "id": "drill-f063",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "4d"
    ],
    "boardCards": [
      "7s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (2-3-4-5, need A or 6) — calls once.",
    "rule": "OESD = check-call on the flop."
  },
  {
    "id": "drill-f064",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "9s"
    ],
    "boardCards": [
      "8s",
      "5s",
      "2d"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw (K-high) on low two-tone — calls with 9 outs.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-f065",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Th"
    ],
    "boardCards": [
      "9h",
      "5h",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw on low two-tone — 9 outs.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-f066",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "9s"
    ],
    "boardCards": [
      "Ts",
      "6s",
      "2d"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "K-high flush draw on low board — calls once.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-f067",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Td"
    ],
    "boardCards": [
      "7d",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "NFD on low board — easy call with 9 outs.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-f068",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "9h"
    ],
    "boardCards": [
      "8h",
      "3h",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw on low two-tone — calls.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-f069",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Js",
      "Ts"
    ],
    "boardCards": [
      "8s",
      "5s",
      "2d"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw on low two-tone board — 9 outs.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-f070",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "8h"
    ],
    "boardCards": [
      "9h",
      "5h",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "J-high flush draw on low board — calls once.",
    "rule": "Any flush draw = check-call on the flop."
  },
  {
    "id": "drill-f071",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Jd"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "BDFD in spades + overcard A — enough equity to call.",
    "rule": "BDFD + overcard = check-call on low boards."
  },
  {
    "id": "drill-f072",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "Kc"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "BDFD + two overcards — enough equity to call once.",
    "rule": "BDFD + overcard = check-call on low boards."
  },
  {
    "id": "drill-f073",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ks"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "BDFD + two overcards on low board — calls once.",
    "rule": "BDFD + overcard = check-call on low boards."
  },
  {
    "id": "drill-f074",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jd"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "BDFD + overcard K on T-high low — calls.",
    "rule": "BDFD + overcard = check-call on low boards."
  },
  {
    "id": "drill-f075",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Kd"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "BDFD + two overcards — enough to call once.",
    "rule": "BDFD + overcard = check-call on low boards."
  },
  {
    "id": "drill-f076",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jh"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired overcards, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f077",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jc"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards but no pair or draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f078",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jh"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcards on T-high — no pair, fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f079",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Jc"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f080",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jd"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold to c-bet.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f081",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jh"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcards without pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f082",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jd"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard (K), no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f083",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qh"
    ],
    "boardCards": [
      "7s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f084",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Qd"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high, no pair, no draw (rainbow board) — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f085",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qh"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high without pair or draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f086",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Jh"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f087",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Jd"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcards, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f088",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Th"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcards, no pair or draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f089",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qc",
      "Jc"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f090",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "9h"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard (J), no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f091",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "9d"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f092",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Td"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcards on low board — no equity.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f093",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "9h"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f094",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "9c"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high, no pair, no FD on rainbow — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f095",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "8d"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard + no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f096",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Td"
    ],
    "boardCards": [
      "7s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f097",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "9c"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard (J), no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f098",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Td"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f099",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "8c"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f100",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "4d"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f101",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "9d"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 7 or 6... no — T,9,8,5: no 4 in a row) — unpaired air, fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f102",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "7h"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot? No 4 in sequence — unpaired, fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f103",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6d",
      "Kd"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 5 for 4-5-6-7) — only 4 outs, fold.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f104",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Tc"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 9 for 8-9-T-J) — only 4 outs.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f105",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7d",
      "6d"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 8 for 6-7-8-9) — fold.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f106",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "7h"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 8 for 6-7-8-9) — not enough equity.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f107",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "5h"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 3 for 2-3-4-5-6) — fold.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f108",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "8d"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 7 for 5-6-7-8-9) — only 4 outs, fold.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f109",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "9d"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 8 for 8-9-T-J... 8,9,T have J: need 8 or Q) — fold.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f110",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6d",
      "4d"
    ],
    "boardCards": [
      "7s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 5 for 3-4-5-6) — only 4 outs, fold.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f111",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "3d"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need A or 6 for a straight) — fold.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f112",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "3d"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need A or 6) — fold.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f113",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "3h"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 5 for 2-3-4-5-6) — fold.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f114",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "6d"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Weak draw — unpaired, only a gutshot at best.",
    "rule": "Bare gutshots = check-fold on low boards."
  },
  {
    "id": "drill-f115",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "8d"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, no pair, no real draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f116",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "8h"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f117",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "9d"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no pair or draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f118",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "8d"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f119",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "9d"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3h"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f120",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "9c"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, no pair, rainbow — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f121",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "8d"
    ],
    "boardCards": [
      "7s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcards, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f122",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Tc"
    ],
    "boardCards": [
      "8h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no draw on rainbow — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f123",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Td"
    ],
    "boardCards": [
      "9d",
      "6c",
      "3s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high, no pair, no draw (rainbow) — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f124",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "8d"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Two overcards, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-f125",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "7h"
    ],
    "boardCards": [
      "8d",
      "5c",
      "2s"
    ],
    "situationPrompt": "BTN c-bets on a low, disconnected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold."
  },
  {
    "id": "drill-g001",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Tc"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Top two pair on connected board — nuts justify a raise.",
    "rule": "Only nuts (sets, straights, top two) = check-raise on connected boards."
  },
  {
    "id": "drill-g002",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "Jc"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Top two pair on dynamic board — raise for value.",
    "rule": "Only nuts (sets, straights, top two) = check-raise on connected boards."
  },
  {
    "id": "drill-g003",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "8s"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Top two pair on very connected board — strong enough to raise.",
    "rule": "Only nuts (sets, straights, top two) = check-raise on connected boards."
  },
  {
    "id": "drill-g004",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Jc"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Top set on connected board — raise for value.",
    "rule": "Only nuts (sets, straights, top two) = check-raise on connected boards."
  },
  {
    "id": "drill-g005",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "7s"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Bottom set on dynamic board — still a monster.",
    "rule": "Only nuts (sets, straights, top two) = check-raise on connected boards."
  },
  {
    "id": "drill-g006",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7s",
      "7d"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Bottom set on connected board — check-raise.",
    "rule": "Only nuts (sets, straights, top two) = check-raise on connected boards."
  },
  {
    "id": "drill-g007",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "Tc"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Top set on connected board — raise.",
    "rule": "Only nuts (sets, straights, top two) = check-raise on connected boards."
  },
  {
    "id": "drill-g008",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9c"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Middle set on connected board — raise for value.",
    "rule": "Only nuts (sets, straights, top two) = check-raise on connected boards."
  },
  {
    "id": "drill-g009",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Ts"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Flopped the nut straight (J-T-9-8-7) — raise for value.",
    "rule": "Made straights = check-raise on connected boards."
  },
  {
    "id": "drill-g010",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "7h"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Flopped a straight (T-9-8-7-6) — raise.",
    "rule": "Made straights = check-raise on connected boards."
  },
  {
    "id": "drill-g011",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "9d"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "8c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Flopped the nut straight (Q-J-T-9-8) — raise for value.",
    "rule": "Made straights = check-raise on connected boards."
  },
  {
    "id": "drill-g012",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "7h"
    ],
    "boardCards": [
      "Js",
      "Td",
      "8c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Flopped the nut straight (J-T-9-8-7) — raise.",
    "rule": "Made straights = check-raise on connected boards."
  },
  {
    "id": "drill-g013",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "6d"
    ],
    "boardCards": [
      "Ts",
      "9h",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Flopped a straight (T-9-8-7-6) — raise for value.",
    "rule": "Made straights = check-raise on connected boards."
  },
  {
    "id": "drill-g014",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "5h"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Flopped a straight (9-8-7-6-5) — raise.",
    "rule": "Made straights = check-raise on connected boards."
  },
  {
    "id": "drill-g015",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Tc"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Middle set on connected board — raise for value.",
    "rule": "Only nuts (sets, straights, top two) = check-raise on connected boards."
  },
  {
    "id": "drill-g016",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "4h"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair on connected board — call, resist the urge to raise.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g017",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "8c"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair J with 8 kicker — just call.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g018",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "8d"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair Q on dynamic board — check-call, don't raise.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g019",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "9h"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair Q with 9 kicker — just call.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g020",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "5d"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (9s) on very connected board — just call.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g021",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Tc",
      "8c"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair T on connected board — call.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g022",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "5c"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair J on connected board — call, fold to raise.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g023",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "8d"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair Q on connected board — just call.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g024",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "5h"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair (9s) — check-call on connected texture.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g025",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "5d"
    ],
    "boardCards": [
      "Ts",
      "9h",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair T — check-call, don't raise.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g026",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "5h"
    ],
    "boardCards": [
      "Js",
      "Td",
      "8c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair J on very connected board — call.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g027",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7s",
      "5s"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (7s) on connected board — calls once.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g028",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "8h"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (Ts) on connected board — call, don't raise.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g029",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "8h"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Second pair (Js) on dynamic board — call once.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g030",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "8h"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (8s) on connected board — call, resist raising.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g031",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "7h"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (9s) on connected board — call.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g032",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "7h"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (9s) on connected board — call.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g033",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "8s"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (Ts) on connected board — call once.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g034",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "5h"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (8s) — check-call on connected texture.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g035",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "5d"
    ],
    "boardCards": [
      "Ts",
      "9h",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Middle pair (9s) on connected board — call.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g036",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "5h"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (6s) on connected board — calls once.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g037",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "5h"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (7s) on dynamic board — calls once.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g038",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6d",
      "4d"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (6s) on connected board — calls.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g039",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "4h"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (6s) on connected board — call once.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g040",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "5h"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (6s) on connected board — calls.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g041",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Kh"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (KK) on connected board — just call, don't raise.",
    "rule": "Overpairs = check-call on connected boards. Don't bloat pot."
  },
  {
    "id": "drill-g042",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (KK) on dynamic board — call only.",
    "rule": "Overpairs = check-call on connected boards. Don't bloat pot."
  },
  {
    "id": "drill-g043",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on very connected board — just call.",
    "rule": "Overpairs = check-call on connected boards. Don't bloat pot."
  },
  {
    "id": "drill-g044",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Js"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on connected board — call.",
    "rule": "Overpairs = check-call on connected boards. Don't bloat pot."
  },
  {
    "id": "drill-g045",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "Tc"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) on connected board — call only.",
    "rule": "Overpairs = check-call on connected boards. Don't bloat pot."
  },
  {
    "id": "drill-g046",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Kh"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (KK) on connected board — discipline, just call.",
    "rule": "Overpairs = check-call on connected boards. Don't bloat pot."
  },
  {
    "id": "drill-g047",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Js"
    ],
    "boardCards": [
      "Ts",
      "9h",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on connected board — call.",
    "rule": "Overpairs = check-call on connected boards. Don't bloat pot."
  },
  {
    "id": "drill-g048",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (KK) on connected board — just call.",
    "rule": "Overpairs = check-call on connected boards. Don't bloat pot."
  },
  {
    "id": "drill-g049",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "9h"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (Q-J-T-9, need K or 8) — calls once.",
    "rule": "OESD = check-call on connected boards."
  },
  {
    "id": "drill-g050",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Th"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (K-Q-J-T, need A or 9) — calls.",
    "rule": "OESD = check-call on connected boards."
  },
  {
    "id": "drill-g051",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "6d"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (T-9-8-7, need J or 6) — calls once.",
    "rule": "OESD = check-call on connected boards."
  },
  {
    "id": "drill-g052",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "7d"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (T-9-8-7, need J or 6) — calls.",
    "rule": "OESD = check-call on connected boards."
  },
  {
    "id": "drill-g053",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "8h"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (J-T-9-8, need Q or 7) — calls once.",
    "rule": "OESD = check-call on connected boards."
  },
  {
    "id": "drill-g054",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "9h"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (Q-J-T-9, need K or 8) — calls.",
    "rule": "OESD = check-call on connected boards."
  },
  {
    "id": "drill-g055",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "7h"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (T-9-8-7, need J or 6) — calls once.",
    "rule": "OESD = check-call on connected boards."
  },
  {
    "id": "drill-g056",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "8d"
    ],
    "boardCards": [
      "Ts",
      "9h",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (J-T-9-8, need Q or 7) — calls.",
    "rule": "OESD = check-call on connected boards."
  },
  {
    "id": "drill-g057",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "9h"
    ],
    "boardCards": [
      "Js",
      "Td",
      "8c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (Q-J-T-9, need K or 8) — calls once.",
    "rule": "OESD = check-call on connected boards."
  },
  {
    "id": "drill-g058",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "6d"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "OESD (9-8-7-6, need T or 5) — calls.",
    "rule": "OESD = check-call on connected boards."
  },
  {
    "id": "drill-g059",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "9s"
    ],
    "boardCards": [
      "Js",
      "Ts",
      "6d"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw (A-high) on connected two-tone — calls.",
    "rule": "Any flush draw = check-call on connected boards."
  },
  {
    "id": "drill-g060",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "8s"
    ],
    "boardCards": [
      "Qs",
      "Js",
      "7d"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw (K-high) on connected two-tone — calls.",
    "rule": "Any flush draw = check-call on connected boards."
  },
  {
    "id": "drill-g061",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Th"
    ],
    "boardCards": [
      "9h",
      "8h",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw on connected two-tone — 9 outs, call.",
    "rule": "Any flush draw = check-call on connected boards."
  },
  {
    "id": "drill-g062",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "7s"
    ],
    "boardCards": [
      "Ts",
      "9s",
      "6d"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw on connected two-tone — calls.",
    "rule": "Any flush draw = check-call on connected boards."
  },
  {
    "id": "drill-g063",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Th"
    ],
    "boardCards": [
      "Jh",
      "9h",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "NFD on connected board — calls once.",
    "rule": "Any flush draw = check-call on connected boards."
  },
  {
    "id": "drill-g064",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "4s"
    ],
    "boardCards": [
      "Js",
      "Ts",
      "6d"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw on connected board — calls.",
    "rule": "Any flush draw = check-call on connected boards."
  },
  {
    "id": "drill-g065",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "5h"
    ],
    "boardCards": [
      "9h",
      "8h",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw on connected board — 9 outs, call.",
    "rule": "Any flush draw = check-call on connected boards."
  },
  {
    "id": "drill-g066",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "5h"
    ],
    "boardCards": [
      "Qh",
      "Th",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "NFD on connected board — calls once.",
    "rule": "Any flush draw = check-call on connected boards."
  },
  {
    "id": "drill-g067",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "8s"
    ],
    "boardCards": [
      "Js",
      "Ts",
      "6d"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw + OESD = combo draw — check-CALL, not raise on connected.",
    "rule": "Combo draws = check-call on connected boards. Discipline zone."
  },
  {
    "id": "drill-g068",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "7h"
    ],
    "boardCards": [
      "9h",
      "8h",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw + OESD on connected board — combo draw, but just call.",
    "rule": "Combo draws = check-call on connected boards. Discipline zone."
  },
  {
    "id": "drill-g069",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "7s"
    ],
    "boardCards": [
      "Ts",
      "9s",
      "6d"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Flush draw + OESD — combo draw, check-call only.",
    "rule": "Combo draws = check-call on connected boards. Discipline zone."
  },
  {
    "id": "drill-g070",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9s"
    ],
    "boardCards": [
      "Qs",
      "Js",
      "7d"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "FD + OESD — strong combo but check-call on connected boards.",
    "rule": "Combo draws = check-call on connected boards. Discipline zone."
  },
  {
    "id": "drill-g071",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "8h"
    ],
    "boardCards": [
      "Jh",
      "9h",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "FD + OESD — combo draw, resist urge to raise.",
    "rule": "Combo draws = check-call on connected boards. Discipline zone."
  },
  {
    "id": "drill-g072",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "6s"
    ],
    "boardCards": [
      "Js",
      "Ts",
      "6d"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "FD + bottom pair — combo draw, check-call.",
    "rule": "Combo draws = check-call on connected boards. Discipline zone."
  },
  {
    "id": "drill-g073",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "6h"
    ],
    "boardCards": [
      "9h",
      "8h",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "NFD + bottom pair — combo draw, but just call on connected boards.",
    "rule": "Combo draws = check-call on connected boards. Discipline zone."
  },
  {
    "id": "drill-g074",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "Tc"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Second pair + gutshot — check-call, don't raise.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g075",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "7h"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Top pair + gutshot — still just check-call on connected texture.",
    "rule": "Any pair = check-call on connected boards. NEVER raise one pair here."
  },
  {
    "id": "drill-g076",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "4h"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold on connected board.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g077",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "4h"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, overcard K but no pair or draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g078",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "4d"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired overcards — no pair, no draw, fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g079",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "4h"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g080",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "4d"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g081",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "4h"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold on connected texture.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g082",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "4d"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired overcards — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g083",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "4h"
    ],
    "boardCards": [
      "Ts",
      "9h",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g084",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "4d"
    ],
    "boardCards": [
      "Js",
      "Td",
      "8c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g085",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "3d"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g086",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "3d"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high, no pair — fold on connected board.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g087",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "3d"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g088",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "3d"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high, unpaired — fold on connected texture.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g089",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "3h"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high, no pair, no real draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g090",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "3d"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g091",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "3h"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g092",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "3d"
    ],
    "boardCards": [
      "Ts",
      "9h",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "A-high with no pair — fold on connected board.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g093",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "5d"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g094",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "4d"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g095",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "4h"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g096",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "4d"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g097",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "4h"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g098",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "5d"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired, no draw — fold on dynamic board.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g099",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "4d"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard, no pair, no draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g100",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "4d"
    ],
    "boardCards": [
      "Ts",
      "9h",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard, no pair — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g101",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "8d"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 9 or Q... K-Q not enough) — fold.",
    "rule": "Bare gutshots = check-fold on connected boards."
  },
  {
    "id": "drill-g102",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need T for 8-9-T-J) — fold.",
    "rule": "Bare gutshots = check-fold on connected boards."
  },
  {
    "id": "drill-g103",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "4s"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard, gutshot possibility but no real draw — fold.",
    "rule": "Bare gutshots = check-fold on connected boards."
  },
  {
    "id": "drill-g104",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "4c"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 8 for J-T-9-8) — only 4 outs, fold.",
    "rule": "Bare gutshots = check-fold on connected boards."
  },
  {
    "id": "drill-g105",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "4d"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need T for Q-J-T-9) — fold.",
    "rule": "Bare gutshots = check-fold on connected boards."
  },
  {
    "id": "drill-g106",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "5d"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 8 for T-9-8-7) — fold.",
    "rule": "Bare gutshots = check-fold on connected boards."
  },
  {
    "id": "drill-g107",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "4d"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare gutshot (need 7 for T-9-8-7) — fold.",
    "rule": "Bare gutshots = check-fold on connected boards."
  },
  {
    "id": "drill-g108",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "5d"
    ],
    "boardCards": [
      "Ts",
      "9h",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard K, no pair, no real draw — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g109",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "5d"
    ],
    "boardCards": [
      "Js",
      "Td",
      "8c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard, no pair, no draw — fold.",
    "rule": "Bare gutshots = check-fold on connected boards."
  },
  {
    "id": "drill-g110",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "3d"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "One overcard, bare gutshot at best — fold.",
    "rule": "Bare gutshots = check-fold on connected boards."
  },
  {
    "id": "drill-g111",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6d",
      "4d"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "No pair, bare gutshot — fold.",
    "rule": "Bare gutshots = check-fold on connected boards."
  },
  {
    "id": "drill-g112",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "3h"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Overcard, no pair, bare BDFD — fold.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g113",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "3d"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD, no pair — fold.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g114",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "3d"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD, no pair — fold.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g115",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "3d"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "6h"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — fold. Don't chase runner-runner.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g116",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "3d"
    ],
    "boardCards": [
      "Jh",
      "9d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — fold.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g117",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "3d"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — fold.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g118",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "3d"
    ],
    "boardCards": [
      "9s",
      "8d",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — fold on connected board.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g119",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "3h"
    ],
    "boardCards": [
      "Ts",
      "9h",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — fold.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g120",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "3d"
    ],
    "boardCards": [
      "Js",
      "Td",
      "8c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — fold.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g121",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "3d"
    ],
    "boardCards": [
      "Js",
      "Ts",
      "6d"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "No pair, bare BDFD in diamonds — fold.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g122",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "3d"
    ],
    "boardCards": [
      "Qs",
      "Js",
      "7d"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Bare BDFD — fold on dynamic board.",
    "rule": "Bare BDFD = check-fold on connected boards."
  },
  {
    "id": "drill-g123",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "2h"
    ],
    "boardCards": [
      "Js",
      "Td",
      "6c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Complete air — fold immediately.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g124",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "2h"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Complete air — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-g125",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "2d"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BTN c-bets on a medium, connected board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Complete air on connected board — fold.",
    "rule": "Unpaired no-draw = check-fold on connected boards."
  },
  {
    "id": "drill-h001",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "5h"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Trips — check-raise on paired board.",
    "rule": "Trips = check-raise on paired boards."
  },
  {
    "id": "drill-h002",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "5h"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Trips — raise for value.",
    "rule": "Trips = check-raise on paired boards."
  },
  {
    "id": "drill-h003",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5s",
      "4s"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Trips — raise on paired board.",
    "rule": "Trips = check-raise on paired boards."
  },
  {
    "id": "drill-h004",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "5h"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Trips — check-raise.",
    "rule": "Trips = check-raise on paired boards."
  },
  {
    "id": "drill-h005",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "8s"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Trips — raise for value.",
    "rule": "Trips = check-raise on paired boards."
  },
  {
    "id": "drill-h006",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "9h"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Trips — raise.",
    "rule": "Trips = check-raise on paired boards."
  },
  {
    "id": "drill-h007",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "6h"
    ],
    "boardCards": [
      "4s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Trips — check-raise on paired board.",
    "rule": "Trips = check-raise on paired boards."
  },
  {
    "id": "drill-h008",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3h",
      "5h"
    ],
    "boardCards": [
      "3s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Trips — raise.",
    "rule": "Trips = check-raise on paired boards."
  },
  {
    "id": "drill-h009",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7c",
      "8c"
    ],
    "boardCards": [
      "7h",
      "7d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Trips — raise for max value.",
    "rule": "Trips = check-raise on paired boards."
  },
  {
    "id": "drill-h010",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8c",
      "Tc"
    ],
    "boardCards": [
      "8h",
      "8d",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Trips — raise.",
    "rule": "Trips = check-raise on paired boards."
  },
  {
    "id": "drill-h011",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2d",
      "2s"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Full house (2s full of 7s) — raise.",
    "rule": "Full houses = check-raise on paired boards."
  },
  {
    "id": "drill-h012",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3d",
      "3h"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Full house (3s full of 8s) — raise for value.",
    "rule": "Full houses = check-raise on paired boards."
  },
  {
    "id": "drill-h013",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2d",
      "2s"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Full house (2s full of 5s) — raise.",
    "rule": "Full houses = check-raise on paired boards."
  },
  {
    "id": "drill-h014",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "4s"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Full house (4s full of 9s) — raise.",
    "rule": "Full houses = check-raise on paired boards."
  },
  {
    "id": "drill-h015",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4d",
      "4s"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-raise",
    "explanation": "Full house (4s full of Ts) — raise for value.",
    "rule": "Full houses = check-raise on paired boards."
  },
  {
    "id": "drill-h016",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h017",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on paired board — calls one street.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h018",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "Tc"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h019",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Js"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h020",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Jc"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h021",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Js"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on TT board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h022",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9d"
    ],
    "boardCards": [
      "4s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (99) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h023",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "Tc"
    ],
    "boardCards": [
      "3s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) on paired board — calls one street.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h024",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Jc"
    ],
    "boardCards": [
      "7h",
      "7d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h025",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "Tc"
    ],
    "boardCards": [
      "8h",
      "8d",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h026",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "2d"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (2s) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h027",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "3d"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (3s) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h028",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "2d"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (2s) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h029",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "3d"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (3s) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h030",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "4d"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (4s) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h031",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "4d"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (4s) on TT board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h032",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "2d"
    ],
    "boardCards": [
      "4s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (2s) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h033",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "2d"
    ],
    "boardCards": [
      "3s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (2s) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h034",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "4d"
    ],
    "boardCards": [
      "7h",
      "7d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (4s) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h035",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "5d"
    ],
    "boardCards": [
      "8h",
      "8d",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Bottom pair (5s) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h036",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kh"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Ace-high on paired board — enough showdown value to call once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h037",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kh"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AK on paired board — calls one street.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h038",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Kd"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AK on paired board — showdown value, call once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h039",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qh"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AQ on paired board — ace-high has showdown value.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h040",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AK on paired board — calls once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h041",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kh"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AK on TT board — ace-high calls one street.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h042",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Qd"
    ],
    "boardCards": [
      "4s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AQ on paired board — showdown value, call once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h043",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Jh"
    ],
    "boardCards": [
      "3s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AJ on paired board — ace-high calls once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h044",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Qd"
    ],
    "boardCards": [
      "7h",
      "7d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AQ on paired board — calls one street.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h045",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Jh"
    ],
    "boardCards": [
      "8h",
      "8d",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AJ on paired board — ace-high, call once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h046",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Td"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AT on paired board — ace-high has showdown value.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h047",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qd"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AQ on paired board — calls once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h048",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Jh"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AJ on paired board — ace-high calls one street.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h049",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Td"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AT on paired board — showdown value, call once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h050",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qh"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AQ on paired board — ace-high, call once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h051",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Qd"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AQ on TT board — ace-high calls one street.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h052",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kh"
    ],
    "boardCards": [
      "4s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AK on paired board — calls once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h053",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "9h"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "A9 on paired board — ace-high has enough showdown value.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h054",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "9d"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "A9 on paired board — ace-high calls once.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h055",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Kd"
    ],
    "boardCards": [
      "3s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "AK on paired board — ace-high, call one street.",
    "rule": "Ace-high = check-call on paired boards, fold to turn barrel."
  },
  {
    "id": "drill-h056",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Js"
    ],
    "boardCards": [
      "6h",
      "6d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on paired low — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h057",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "Tc"
    ],
    "boardCards": [
      "5s",
      "5d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h058",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "9s",
      "9d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (JJ) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h059",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9d"
    ],
    "boardCards": [
      "6h",
      "6d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (99) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h060",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "8d"
    ],
    "boardCards": [
      "5s",
      "5d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (88) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h061",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "Tc"
    ],
    "boardCards": [
      "9s",
      "9d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (TT) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h062",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "8d"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (88) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h063",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9d"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (99) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h064",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "7d"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (77) on paired board — calls once.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h065",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "6d"
    ],
    "boardCards": [
      "4s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-call",
    "explanation": "Overpair (66) on paired board — calls.",
    "rule": "Any pair = check-call on paired boards."
  },
  {
    "id": "drill-h066",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "4c"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Unpaired below ace-high — fold on paired board.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h067",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "5h"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "K-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h068",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jd"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KJ on paired board — no ace-high, no pair, fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h069",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Th"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KT on paired board — king-high is not enough, fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h070",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jd"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KJ on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h071",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qh"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KQ on TT board — not ace-high, fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h072",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jd"
    ],
    "boardCards": [
      "4s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KJ on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h073",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Th"
    ],
    "boardCards": [
      "3s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KT on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h074",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Qd"
    ],
    "boardCards": [
      "7h",
      "7d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KQ on paired board — not ace-high, fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h075",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jh"
    ],
    "boardCards": [
      "8h",
      "8d",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KJ on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h076",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Jh"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "QJ on paired board — queen-high, fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h077",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Td"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "QT on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h078",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Jh"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "QJ on paired board — queen-high is not enough.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h079",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Jd"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "QJ on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h080",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Th"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "QT on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h081",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Jd"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "QJ on TT board — not ace-high, fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h082",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Th"
    ],
    "boardCards": [
      "4s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "QT on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h083",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Jd"
    ],
    "boardCards": [
      "3s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "QJ on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h084",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Td"
    ],
    "boardCards": [
      "7h",
      "7d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "QT on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h085",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Jd"
    ],
    "boardCards": [
      "8h",
      "8d",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "QJ on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h086",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "9h"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "J-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h087",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "9d"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "J9 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h088",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Th"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "JT on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h089",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Td"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "JT on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h090",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "8h"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "J8 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h091",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "8d"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "T-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h092",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "6d"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "T6 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h093",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "8d"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "T8 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h094",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "8d"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "T8 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h095",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "6d"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "T6 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h096",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "5h"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "9-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h097",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "6d"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "9-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h098",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "98 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h099",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "7h"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "97 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h100",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "7d"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "97 on TT board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h101",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "8h"
    ],
    "boardCards": [
      "4s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "J8 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h102",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "9d"
    ],
    "boardCards": [
      "3s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "J9 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h103",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "6d"
    ],
    "boardCards": [
      "7h",
      "7d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "T6 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h104",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "9h"
    ],
    "boardCards": [
      "8h",
      "8d",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "J9 on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h105",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jd"
    ],
    "boardCards": [
      "6h",
      "6d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KJ on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h106",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Th"
    ],
    "boardCards": [
      "5s",
      "5d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KT on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h107",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Qd"
    ],
    "boardCards": [
      "9s",
      "9d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "KQ on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h108",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "4h"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "6-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h109",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6d",
      "4d"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Low cards on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h110",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "6h"
    ],
    "boardCards": [
      "5h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Low unpaired on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h111",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "5h"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Low cards on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h112",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7d",
      "5d"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Low unpaired on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h113",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "6h"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Low cards on TT board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h114",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "5d"
    ],
    "boardCards": [
      "4s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Low cards on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h115",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "5h"
    ],
    "boardCards": [
      "3s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Low unpaired on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h116",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "5d"
    ],
    "boardCards": [
      "7h",
      "7d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "9-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h117",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "6h"
    ],
    "boardCards": [
      "8h",
      "8d",
      "5c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "9-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h118",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "5d"
    ],
    "boardCards": [
      "6h",
      "6d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Low cards on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h119",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "7d"
    ],
    "boardCards": [
      "5s",
      "5d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "Low unpaired on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h120",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "6h"
    ],
    "boardCards": [
      "9s",
      "9d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "8-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h121",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "5d"
    ],
    "boardCards": [
      "7s",
      "7d",
      "2c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "K-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h122",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "4d"
    ],
    "boardCards": [
      "8s",
      "8d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "K-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h123",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "5h"
    ],
    "boardCards": [
      "9h",
      "9d",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "K-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h124",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "5d"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "4c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "K-high on TT board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  },
  {
    "id": "drill-h125",
    "heroPos": "BB",
    "villainPos": "BTN",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "4h"
    ],
    "boardCards": [
      "6s",
      "6d",
      "3c"
    ],
    "situationPrompt": "BTN c-bets on a paired board. Choose your response.",
    "correctAction": "check-fold",
    "explanation": "K-high on paired board — fold.",
    "rule": "Unpaired below ace-high = check-fold on paired boards."
  }
];

/**
 * Get drills count
 */
export const BB_DRILLS_COUNT = 500;

/**
 * Get drills by board type
 */
export function getDrillsByBoardType(type: 'E' | 'F' | 'G' | 'H'): PostflopDrill[] {
  const prefix = `drill-${type.toLowerCase()}`;
  return POSTFLOP_BB_DRILLS_500.filter(d => d.id.startsWith(prefix));
}
