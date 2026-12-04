/**
 * Postflop Drill Data - 500 Scenarios
 * Auto-generated from POSTFLOP_500_DRILLS.md
 *
 * DO NOT EDIT MANUALLY - regenerate with: node scripts/parse-postflop-drills.js
 */

import type { PostflopDrill } from './postflopDrills';

/**
 * All 500 postflop drill scenarios
 */
export const POSTFLOP_DRILLS_500: PostflopDrill[] = [
  {
    "id": "drill-a001",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "7s"
    ],
    "boardCards": [
      "8d",
      "7c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two pair beats BB's check-raise range.",
    "rule": "Top two+ on low connected = bet/call."
  },
  {
    "id": "drill-a002",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7s",
      "6s"
    ],
    "boardCards": [
      "7h",
      "6d",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two on a very connected board — still strong enough to bet/call.",
    "rule": "Top two+ on low connected = bet/call."
  },
  {
    "id": "drill-a003",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "9d",
      "8c",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two with a gutshot to the straight.",
    "rule": "Top two+ on low connected = bet/call."
  },
  {
    "id": "drill-a004",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "6d"
    ],
    "boardCards": [
      "8h",
      "7d",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on a connected board — monster hand.",
    "rule": "Sets on low connected = bet/call."
  },
  {
    "id": "drill-a005",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7d",
      "7c"
    ],
    "boardCards": [
      "7s",
      "6h",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on a low connected board.",
    "rule": "Sets on low connected = bet/call."
  },
  {
    "id": "drill-a006",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "8c"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on a dangerous texture — still a monster.",
    "rule": "Sets on low connected = bet/call."
  },
  {
    "id": "drill-a007",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9s"
    ],
    "boardCards": [
      "8d",
      "7c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped the nut straight.",
    "rule": "Made straights = bet/call."
  },
  {
    "id": "drill-a008",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "8s"
    ],
    "boardCards": [
      "7h",
      "6d",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped the nut straight.",
    "rule": "Made straights = bet/call."
  },
  {
    "id": "drill-a009",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Ts"
    ],
    "boardCards": [
      "9d",
      "8c",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped the nut straight.",
    "rule": "Made straights = bet/call."
  },
  {
    "id": "drill-a010",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "7s"
    ],
    "boardCards": [
      "6h",
      "5d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped the nut straight.",
    "rule": "Made straights = bet/call."
  },
  {
    "id": "drill-a011",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9c",
      "8c"
    ],
    "boardCards": [
      "8s",
      "7h",
      "6d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair + OESD feels strong, but BB's range crushes this board. Check to control pot.",
    "rule": "Even top pair + OESD checks on low connected — BB has too many strong hands."
  },
  {
    "id": "drill-a012",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "7s"
    ],
    "boardCards": [
      "7d",
      "6c",
      "5h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair + OESD — tempting to bet, but check. BB has straights, two pairs, and sets.",
    "rule": "Top pair + OESD on low connected = check."
  },
  {
    "id": "drill-a013",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9s"
    ],
    "boardCards": [
      "9h",
      "8c",
      "7d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair + OESD to the nuts — still check on this connected texture.",
    "rule": "Top pair + OESD on low connected = check."
  },
  {
    "id": "drill-a014",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9d"
    ],
    "boardCards": [
      "8d",
      "7s",
      "6h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair + OESD feels like a monster, but check. Board is too BB-favored to build a pot.",
    "rule": "Overpair + OESD on low connected = check."
  },
  {
    "id": "drill-a015",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "8c"
    ],
    "boardCards": [
      "7c",
      "6h",
      "5s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair + OESD — resist the urge to bet. Check entire range on low connected boards.",
    "rule": "Overpair + OESD on low connected = check."
  },
  {
    "id": "drill-a016",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "8d",
      "7c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair but vulnerable to straights and two pairs in BB's range.",
    "rule": "Overpairs on low connected = check."
  },
  {
    "id": "drill-a017",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "9h"
    ],
    "boardCards": [
      "7h",
      "6d",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair + gutshot, but still too vulnerable to bet.",
    "rule": "Overpairs on low connected = check."
  },
  {
    "id": "drill-a018",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "9d",
      "8c",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair but board is too connected.",
    "rule": "Overpairs on low connected = check."
  },
  {
    "id": "drill-a019",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "Qd"
    ],
    "boardCards": [
      "8h",
      "7d",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Big overpair but still check on this texture.",
    "rule": "Overpairs on low connected = check."
  },
  {
    "id": "drill-a020",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "7s",
      "6h",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Even KK checks on low connected boards.",
    "rule": "Overpairs on low connected = check."
  },
  {
    "id": "drill-a021",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ah"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AA without a straight draw checks on this texture.",
    "rule": "Overpairs on low connected = check."
  },
  {
    "id": "drill-a022",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8s"
    ],
    "boardCards": [
      "8d",
      "7c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair + gutshot but not enough to bet.",
    "rule": "Top pair on low connected = check."
  },
  {
    "id": "drill-a023",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "7c"
    ],
    "boardCards": [
      "7h",
      "6d",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair + gutshot — check to control pot.",
    "rule": "Top pair on low connected = check."
  },
  {
    "id": "drill-a024",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "9c"
    ],
    "boardCards": [
      "9d",
      "8c",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair top kicker but board is too dangerous.",
    "rule": "Top pair on low connected = check."
  },
  {
    "id": "drill-a025",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "8c"
    ],
    "boardCards": [
      "8h",
      "7d",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair weak kicker — definitely check.",
    "rule": "Top pair on low connected = check."
  },
  {
    "id": "drill-a026",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "7c"
    ],
    "boardCards": [
      "7s",
      "6h",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair — check on this connected texture.",
    "rule": "Top pair on low connected = check."
  },
  {
    "id": "drill-a027",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "9d"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair + gutshot but still check.",
    "rule": "Top pair on low connected = check."
  },
  {
    "id": "drill-a028",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5s",
      "5h"
    ],
    "boardCards": [
      "8d",
      "7c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair below the board — check and hope.",
    "rule": "Small pairs on low connected = check."
  },
  {
    "id": "drill-a029",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4s",
      "4h"
    ],
    "boardCards": [
      "7h",
      "6d",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair with gutshot — not enough to bet.",
    "rule": "Small pairs on low connected = check."
  },
  {
    "id": "drill-a030",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "6d"
    ],
    "boardCards": [
      "9d",
      "8c",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Bottom pair — check for showdown value.",
    "rule": "Small pairs on low connected = check."
  },
  {
    "id": "drill-a031",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "6d"
    ],
    "boardCards": [
      "9d",
      "8d",
      "5s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Nut flush draw — check to realize equity.",
    "rule": "Flush draws on low connected = check."
  },
  {
    "id": "drill-a032",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kh"
    ],
    "boardCards": [
      "8h",
      "7h",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Nut flush draw + two overs — still check on this texture.",
    "rule": "Flush draws on low connected = check."
  },
  {
    "id": "drill-a033",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "9s"
    ],
    "boardCards": [
      "7s",
      "6s",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Nut flush draw — check on low connected.",
    "rule": "Flush draws on low connected = check."
  },
  {
    "id": "drill-a034",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "Qc"
    ],
    "boardCards": [
      "9c",
      "8c",
      "7h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Nut flush draw + overcard — check.",
    "rule": "Flush draws on low connected = check."
  },
  {
    "id": "drill-a035",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Qd"
    ],
    "boardCards": [
      "8d",
      "7d",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Flush draw + two overs — check on this board.",
    "rule": "Flush draws on low connected = check."
  },
  {
    "id": "drill-a036",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Th"
    ],
    "boardCards": [
      "7h",
      "6h",
      "4s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Flush draw + two overs — check.",
    "rule": "Flush draws on low connected = check."
  },
  {
    "id": "drill-a037",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "9h"
    ],
    "boardCards": [
      "8d",
      "7c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD (9-8-7-6, need T or 5) with overcard — check to realize equity.",
    "rule": "OESDs on low connected = check."
  },
  {
    "id": "drill-a038",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "8h"
    ],
    "boardCards": [
      "7h",
      "6d",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD (8-7-6-5, need 9 or 4) with overcard — check on this texture.",
    "rule": "OESDs on low connected = check."
  },
  {
    "id": "drill-a039",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Th"
    ],
    "boardCards": [
      "9d",
      "8c",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD (T-9-8-7, need J or 6) with overcard — check.",
    "rule": "OESDs on low connected = check."
  },
  {
    "id": "drill-a040",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Ts"
    ],
    "boardCards": [
      "8h",
      "7d",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + two overs — not enough to bet.",
    "rule": "Gutshots on low connected = check."
  },
  {
    "id": "drill-a041",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qc",
      "Jc"
    ],
    "boardCards": [
      "8s",
      "7h",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Two overs + backdoor — essentially air.",
    "rule": "Backdoor draws on low boards = check."
  },
  {
    "id": "drill-a042",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qh"
    ],
    "boardCards": [
      "7d",
      "6c",
      "5h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Two overs + backdoor flush — check and give up.",
    "rule": "Backdoor draws on low boards = check."
  },
  {
    "id": "drill-a043",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Jh"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard — not enough.",
    "rule": "Weak draws on low boards = check."
  },
  {
    "id": "drill-a044",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "Tc"
    ],
    "boardCards": [
      "8d",
      "7c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot needing a 9 — weak draw, J-T don't connect enough.",
    "rule": "Weak draws on low boards = check."
  },
  {
    "id": "drill-a045",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9d"
    ],
    "boardCards": [
      "7s",
      "6h",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + two overs — check.",
    "rule": "Weak draws on low boards = check."
  },
  {
    "id": "drill-a046",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Qc"
    ],
    "boardCards": [
      "9d",
      "8c",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Two overs only — check.",
    "rule": "Overcards on low boards = check."
  },
  {
    "id": "drill-a047",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Jd"
    ],
    "boardCards": [
      "8h",
      "7d",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Two overs — no connection to board.",
    "rule": "Overcards on low boards = check."
  },
  {
    "id": "drill-a048",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Jc"
    ],
    "boardCards": [
      "7c",
      "6h",
      "5s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Two overs + backdoor — check.",
    "rule": "Overcards on low boards = check."
  },
  {
    "id": "drill-a049",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Qs"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AQ is air on this board.",
    "rule": "Overcards on low boards = check."
  },
  {
    "id": "drill-a050",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Ts"
    ],
    "boardCards": [
      "8d",
      "7c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "K-high with gutshot — not enough.",
    "rule": "Weak draws on low boards = check."
  },
  {
    "id": "drill-a051",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "Ks"
    ],
    "boardCards": [
      "8d",
      "7c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK is pure air here.",
    "rule": "Premium preflop ≠ premium postflop."
  },
  {
    "id": "drill-a052",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "7h",
      "6d",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK missed completely.",
    "rule": "AK on low boards = air."
  },
  {
    "id": "drill-a053",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Kh"
    ],
    "boardCards": [
      "9d",
      "8c",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK with no connection.",
    "rule": "AK on low boards = air."
  },
  {
    "id": "drill-a054",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Qc"
    ],
    "boardCards": [
      "8h",
      "7d",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AQ is air on this texture.",
    "rule": "Broadway hands on low boards = air."
  },
  {
    "id": "drill-a055",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Qh"
    ],
    "boardCards": [
      "7s",
      "6h",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KQ is air here.",
    "rule": "Broadway hands on low boards = air."
  },
  {
    "id": "drill-a056",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jh"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KJ with gutshot — still mostly air.",
    "rule": "Weak gutshots on low boards = air."
  },
  {
    "id": "drill-a057",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Tc"
    ],
    "boardCards": [
      "8d",
      "7c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "QT has a gutshot needing a 9 — Q doesn't connect. Weak draw, essentially air.",
    "rule": "Weak gutshots on low boards = air."
  },
  {
    "id": "drill-a058",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "9d"
    ],
    "boardCards": [
      "7h",
      "6d",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "J9 is air on this board.",
    "rule": "Disconnected hands on low boards = air."
  },
  {
    "id": "drill-a059",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "4c"
    ],
    "boardCards": [
      "9d",
      "8c",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A4 suited is air here.",
    "rule": "Suited Ax on low boards = air."
  },
  {
    "id": "drill-a060",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "3s"
    ],
    "boardCards": [
      "8h",
      "7d",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A3 suited — no connection.",
    "rule": "Suited Ax on low boards = air."
  },
  {
    "id": "drill-b001",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kc"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "TPTK on dry Axx.",
    "rule": "TPTK on dry boards = bet/call."
  },
  {
    "id": "drill-b002",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "Kh"
    ],
    "boardCards": [
      "Ad",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "TPTK on dry Axx.",
    "rule": "TPTK on dry boards = bet/call."
  },
  {
    "id": "drill-b003",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Kd"
    ],
    "boardCards": [
      "Ah",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "TPTK on dry Axx.",
    "rule": "TPTK on dry boards = bet/call."
  },
  {
    "id": "drill-b004",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qc"
    ],
    "boardCards": [
      "As",
      "6c",
      "2h"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top pair strong kicker on dry Axx.",
    "rule": "Strong TP on dry boards = bet/call."
  },
  {
    "id": "drill-b005",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "Qh"
    ],
    "boardCards": [
      "Ad",
      "7s",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AQ on dry Axx.",
    "rule": "Strong TP on dry boards = bet/call."
  },
  {
    "id": "drill-b006",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Qc"
    ],
    "boardCards": [
      "Ah",
      "8c",
      "4d"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AQ on dry Axx.",
    "rule": "Strong TP on dry boards = bet/call."
  },
  {
    "id": "drill-b007",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qc"
    ],
    "boardCards": [
      "Ks",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top pair strong kicker on dry Kxx.",
    "rule": "Strong TP on dry boards = bet/call."
  },
  {
    "id": "drill-b008",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Qh"
    ],
    "boardCards": [
      "Kd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KQ on dry Kxx.",
    "rule": "Strong TP on dry boards = bet/call."
  },
  {
    "id": "drill-b009",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Qd"
    ],
    "boardCards": [
      "Kh",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KQ on dry Kxx.",
    "rule": "Strong TP on dry boards = bet/call."
  },
  {
    "id": "drill-b010",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Kc"
    ],
    "boardCards": [
      "Qs",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top pair second kicker on dry Qxx.",
    "rule": "Strong TP on dry boards = bet/call."
  },
  {
    "id": "drill-b011",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qc",
      "Kh"
    ],
    "boardCards": [
      "Qd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KQ on dry Qxx.",
    "rule": "Strong TP on dry boards = bet/call."
  },
  {
    "id": "drill-b012",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "Kd"
    ],
    "boardCards": [
      "Qh",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KQ on dry Qxx.",
    "rule": "Strong TP on dry boards = bet/call."
  },
  {
    "id": "drill-b013",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "7c"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on dry Axx.",
    "rule": "Sets on dry boards = bet/call."
  },
  {
    "id": "drill-b014",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "8s"
    ],
    "boardCards": [
      "Kd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on dry Kxx.",
    "rule": "Sets on dry boards = bet/call."
  },
  {
    "id": "drill-b015",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "9c"
    ],
    "boardCards": [
      "Qh",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on dry Qxx.",
    "rule": "Sets on dry boards = bet/call."
  },
  {
    "id": "drill-b016",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2h",
      "2s"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on dry Axx.",
    "rule": "Sets on dry boards = bet/call."
  },
  {
    "id": "drill-b017",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3h",
      "3c"
    ],
    "boardCards": [
      "Kd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on dry Kxx.",
    "rule": "Sets on dry boards = bet/call."
  },
  {
    "id": "drill-b018",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4s",
      "4h"
    ],
    "boardCards": [
      "Qh",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on dry Qxx.",
    "rule": "Sets on dry boards = bet/call."
  },
  {
    "id": "drill-b019",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qd"
    ],
    "boardCards": [
      "Td",
      "8c",
      "4s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on dry board.",
    "rule": "Overpairs on dry boards = bet/call."
  },
  {
    "id": "drill-b020",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Kc"
    ],
    "boardCards": [
      "Jh",
      "7d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on dry board.",
    "rule": "Overpairs on dry boards = bet/call."
  },
  {
    "id": "drill-b021",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "Ts",
      "6c",
      "2h"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on dry board.",
    "rule": "Overpairs on dry boards = bet/call."
  },
  {
    "id": "drill-b022",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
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
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on dry board.",
    "rule": "Overpairs on dry boards = bet/call."
  },
  {
    "id": "drill-b023",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "9c"
    ],
    "boardCards": [
      "8h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on dry board.",
    "rule": "Overpairs on dry boards = bet/call."
  },
  {
    "id": "drill-b024",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "8d"
    ],
    "boardCards": [
      "7s",
      "4c",
      "2h"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on dry low board.",
    "rule": "Overpairs on dry boards = bet/call."
  },
  {
    "id": "drill-b025",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ad"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dry Axx — monster.",
    "rule": "Top set = bet/call."
  },
  {
    "id": "drill-b026",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kc"
    ],
    "boardCards": [
      "Kd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dry Kxx.",
    "rule": "Top set = bet/call."
  },
  {
    "id": "drill-b027",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "Qc"
    ],
    "boardCards": [
      "Qh",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dry Qxx.",
    "rule": "Top set = bet/call."
  },
  {
    "id": "drill-b028",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ks"
    ],
    "boardCards": [
      "Qs",
      "7s",
      "4d"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + two overcards = combo equity.",
    "rule": "NFD + overcards on dry = bet/call."
  },
  {
    "id": "drill-b029",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Qd"
    ],
    "boardCards": [
      "Kd",
      "8d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + overcard.",
    "rule": "NFD + overcards on dry = bet/call."
  },
  {
    "id": "drill-b030",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qh"
    ],
    "boardCards": [
      "Ah",
      "7h",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flush draw + pair outs on Axx.",
    "rule": "NFD + overcards on dry = bet/call."
  },
  {
    "id": "drill-b031",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Qs"
    ],
    "boardCards": [
      "Ks",
      "9s",
      "4d"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + overcard.",
    "rule": "NFD + overcards on dry = bet/call."
  },
  {
    "id": "drill-b032",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Kd"
    ],
    "boardCards": [
      "Qd",
      "7d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + two overcards.",
    "rule": "NFD + overcards on dry = bet/call."
  },
  {
    "id": "drill-b033",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Qs"
    ],
    "boardCards": [
      "As",
      "8s",
      "4d"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flush draw on Axx with two big cards.",
    "rule": "NFD + overcards on dry = bet/call."
  },
  {
    "id": "drill-b034",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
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
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Top pair medium kicker — bet for value, fold to raise.",
    "rule": "TP medium kicker on dry = bet/fold."
  },
  {
    "id": "drill-b035",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "9h"
    ],
    "boardCards": [
      "Ad",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "A9 on Axx — bet/fold.",
    "rule": "TP medium kicker on dry = bet/fold."
  },
  {
    "id": "drill-b036",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Td"
    ],
    "boardCards": [
      "Ah",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AT on Axx — value but fold to aggression.",
    "rule": "TP medium kicker on dry = bet/fold."
  },
  {
    "id": "drill-b037",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "9c"
    ],
    "boardCards": [
      "Ks",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "K9 on Kxx — bet/fold.",
    "rule": "TP weak kicker on dry = bet/fold."
  },
  {
    "id": "drill-b038",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Tc"
    ],
    "boardCards": [
      "Kd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KT on Kxx — bet/fold.",
    "rule": "TP weak kicker on dry = bet/fold."
  },
  {
    "id": "drill-b039",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Jh"
    ],
    "boardCards": [
      "Kh",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KJ on Kxx — bet for value, fold to check-raise.",
    "rule": "TP medium kicker on dry = bet/fold."
  },
  {
    "id": "drill-b040",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Tc"
    ],
    "boardCards": [
      "Qs",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "QT on Qxx — bet/fold.",
    "rule": "TP weak kicker on dry = bet/fold."
  },
  {
    "id": "drill-b041",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qc",
      "9h"
    ],
    "boardCards": [
      "Qd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Q9 on Qxx — bet/fold.",
    "rule": "TP weak kicker on dry = bet/fold."
  },
  {
    "id": "drill-b042",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "Jd"
    ],
    "boardCards": [
      "Qh",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "QJ on Qxx — bet/fold.",
    "rule": "TP medium kicker on dry = bet/fold."
  },
  {
    "id": "drill-b043",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "8c"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Middle pair on dry Axx — bet small, fold to raise.",
    "rule": "Middle pair on dry = bet/fold."
  },
  {
    "id": "drill-b044",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "9s"
    ],
    "boardCards": [
      "Kd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Middle pair on dry Kxx — bet/fold.",
    "rule": "Middle pair on dry = bet/fold."
  },
  {
    "id": "drill-b045",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "Tc"
    ],
    "boardCards": [
      "Qh",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Middle pair on dry Qxx — bet/fold.",
    "rule": "Middle pair on dry = bet/fold."
  },
  {
    "id": "drill-b046",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5d"
    ],
    "boardCards": [
      "As",
      "8d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on dry Axx — bet once, then check down.",
    "rule": "Small pairs on dry = bet flop, check turn/river."
  },
  {
    "id": "drill-b047",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4c"
    ],
    "boardCards": [
      "Kd",
      "7c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on dry Kxx — bet once.",
    "rule": "Small pairs on dry = bet flop, check turn/river."
  },
  {
    "id": "drill-b048",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "6d"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on dry Qxx — bet/fold.",
    "rule": "Small pairs on dry = bet flop, check turn/river."
  },
  {
    "id": "drill-b049",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5c"
    ],
    "boardCards": [
      "Js",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on dry Jxx — bet once.",
    "rule": "Small pairs on dry = bet flop, check turn/river."
  },
  {
    "id": "drill-b050",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4d"
    ],
    "boardCards": [
      "Td",
      "6c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on dry Txx — bet/fold.",
    "rule": "Small pairs on dry = bet flop, check turn/river."
  },
  {
    "id": "drill-b051",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3s",
      "3c"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on dry board — bet once.",
    "rule": "Small pairs on dry = bet flop, check turn/river."
  },
  {
    "id": "drill-b052",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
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
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Bare NFD — bet as semi-bluff, fold to raise.",
    "rule": "Bare NFD on dry = bet/fold."
  },
  {
    "id": "drill-b053",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "5d"
    ],
    "boardCards": [
      "Kd",
      "8d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Bare NFD — not enough to call a raise.",
    "rule": "Bare NFD on dry = bet/fold."
  },
  {
    "id": "drill-b054",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "9h"
    ],
    "boardCards": [
      "Ah",
      "7h",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Flush draw but no overcards on Axx.",
    "rule": "Bare NFD on dry = bet/fold."
  },
  {
    "id": "drill-b055",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jd"
    ],
    "boardCards": [
      "As",
      "9c",
      "4d"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Two overs + backdoor — bet as bluff, fold to raise.",
    "rule": "Backdoor draws on dry = bet/fold."
  },
  {
    "id": "drill-b056",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qc",
      "Jc"
    ],
    "boardCards": [
      "Kd",
      "7s",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Two overs + backdoor — bet/fold.",
    "rule": "Backdoor draws on dry = bet/fold."
  },
  {
    "id": "drill-b057",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Jh"
    ],
    "boardCards": [
      "Qh",
      "8c",
      "3d"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AJ on Qxx — bet as bluff, fold to raise.",
    "rule": "Overcards on dry = bet/fold."
  },
  {
    "id": "drill-b058",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qc"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KQ on Axx — bet as bluff, fold to raise.",
    "rule": "Overcards on dry = bet/fold."
  },
  {
    "id": "drill-b059",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Jd"
    ],
    "boardCards": [
      "Kd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AJ on Kxx — bluff, fold to resistance.",
    "rule": "Overcards on dry = bet/fold."
  },
  {
    "id": "drill-b060",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Jh"
    ],
    "boardCards": [
      "Qh",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KJ on Qxx — bet/fold.",
    "rule": "Overcards on dry = bet/fold."
  },
  {
    "id": "drill-b061",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qc"
    ],
    "boardCards": [
      "Js",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AQ on Jxx — bluff, fold to raise.",
    "rule": "Overcards on dry = bet/fold."
  },
  {
    "id": "drill-b062",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qh"
    ],
    "boardCards": [
      "Td",
      "7c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KQ on Txx — bet/fold.",
    "rule": "Overcards on dry = bet/fold."
  },
  {
    "id": "drill-b063",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "Ks"
    ],
    "boardCards": [
      "9h",
      "5d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AK on low dry board — bet/fold.",
    "rule": "Overcards on dry = bet/fold."
  },
  {
    "id": "drill-b064",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Qd"
    ],
    "boardCards": [
      "8s",
      "4c",
      "2h"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KQ on low dry board — bet as bluff.",
    "rule": "Overcards on dry = bet/fold."
  },
  {
    "id": "drill-b065",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Jh"
    ],
    "boardCards": [
      "7d",
      "4c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AJ on low dry board — bet/fold.",
    "rule": "Overcards on dry = bet/fold."
  },
  {
    "id": "drill-b066",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "As",
      "8d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Complete air — no bluff equity.",
    "rule": "Air on dry = check."
  },
  {
    "id": "drill-b067",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "Kd",
      "7c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector missed — check.",
    "rule": "Missed connectors on dry = check."
  },
  {
    "id": "drill-b068",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9s"
    ],
    "boardCards": [
      "Qh",
      "8d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "T9s missed — check.",
    "rule": "Missed connectors on dry = check."
  },
  {
    "id": "drill-b069",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "Tc"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "JT missed — check.",
    "rule": "Missed connectors on dry = check."
  },
  {
    "id": "drill-b070",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "5s"
    ],
    "boardCards": [
      "Kd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "65s is air here — check.",
    "rule": "Small suited connectors on dry = check."
  },
  {
    "id": "drill-b071",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "Qh",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "76s is air — check.",
    "rule": "Small suited connectors on dry = check."
  },
  {
    "id": "drill-b072",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "7h"
    ],
    "boardCards": [
      "Js",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "87s is air — check.",
    "rule": "Small suited connectors on dry = check."
  },
  {
    "id": "drill-b073",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "8s"
    ],
    "boardCards": [
      "Td",
      "5c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "98s is air on Txx — check.",
    "rule": "Missed connectors on dry = check."
  },
  {
    "id": "drill-b074",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "Tc"
    ],
    "boardCards": [
      "9h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "JT is air — check.",
    "rule": "Missed broadways on dry = check."
  },
  {
    "id": "drill-b075",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Jh"
    ],
    "boardCards": [
      "8s",
      "3d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "QJ is air on low board — check.",
    "rule": "Missed broadways on dry = check."
  },
  {
    "id": "drill-c001",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qd"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dynamic board.",
    "rule": "Sets on dynamic = bet/call."
  },
  {
    "id": "drill-c002",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kc"
    ],
    "boardCards": [
      "Kd",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dynamic board.",
    "rule": "Sets on dynamic = bet/call."
  },
  {
    "id": "drill-c003",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ac"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dynamic board.",
    "rule": "Sets on dynamic = bet/call."
  },
  {
    "id": "drill-c004",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Jc"
    ],
    "boardCards": [
      "Ks",
      "Jh",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on dynamic board.",
    "rule": "Sets on dynamic = bet/call."
  },
  {
    "id": "drill-c005",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "Tc"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on dynamic board.",
    "rule": "Sets on dynamic = bet/call."
  },
  {
    "id": "drill-c006",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "8d"
    ],
    "boardCards": [
      "Kd",
      "Qc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on dynamic board.",
    "rule": "Sets on dynamic = bet/call."
  },
  {
    "id": "drill-c007",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Js"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two pair on dynamic board.",
    "rule": "Two pair on dynamic = bet/call."
  },
  {
    "id": "drill-c008",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Td"
    ],
    "boardCards": [
      "Kd",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two pair on dynamic board.",
    "rule": "Two pair on dynamic = bet/call."
  },
  {
    "id": "drill-c009",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Jh"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two pair on dynamic board.",
    "rule": "Two pair on dynamic = bet/call."
  },
  {
    "id": "drill-c010",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jc"
    ],
    "boardCards": [
      "Ks",
      "Jh",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two pair on dynamic board.",
    "rule": "Two pair on dynamic = bet/call."
  },
  {
    "id": "drill-c011",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Tc"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two pair on dynamic board.",
    "rule": "Two pair on dynamic = bet/call."
  },
  {
    "id": "drill-c012",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qh"
    ],
    "boardCards": [
      "Kd",
      "Qc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two pair on dynamic board.",
    "rule": "Two pair on dynamic = bet/call."
  },
  {
    "id": "drill-c013",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qh"
    ],
    "boardCards": [
      "Jh",
      "Td",
      "9c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight on dynamic board.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-c014",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "Qd",
      "Jc",
      "Ts"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped Broadway straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-c015",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ts"
    ],
    "boardCards": [
      "Kh",
      "Qd",
      "Jc"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped Broadway straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-c016",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ah"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on dynamic — can bet/call here.",
    "rule": "Big overpairs on dynamic can bet/call."
  },
  {
    "id": "drill-c017",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qd"
    ],
    "boardCards": [
      "Kd",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair below top card — still strong.",
    "rule": "Overpairs on dynamic can bet/call."
  },
  {
    "id": "drill-c018",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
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
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on dynamic — bet/call.",
    "rule": "Overpairs on dynamic can bet/call."
  },
  {
    "id": "drill-c019",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Tc"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair weak kicker on dynamic — check.",
    "rule": "TP weak kicker on dynamic = check."
  },
  {
    "id": "drill-c020",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "9c"
    ],
    "boardCards": [
      "Kd",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair weak kicker on dynamic — check.",
    "rule": "TP weak kicker on dynamic = check."
  },
  {
    "id": "drill-c021",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Tc"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair medium kicker on dynamic — check.",
    "rule": "TP medium kicker on dynamic = check."
  },
  {
    "id": "drill-c022",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Tc"
    ],
    "boardCards": [
      "Ks",
      "Jh",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair + gutshot — still check on dynamic.",
    "rule": "TP on dynamic = check."
  },
  {
    "id": "drill-c023",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "9h"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair weak kicker — check.",
    "rule": "TP weak kicker on dynamic = check."
  },
  {
    "id": "drill-c024",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jd"
    ],
    "boardCards": [
      "Kd",
      "Qc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair good kicker but dynamic board — check.",
    "rule": "TP on dynamic = check."
  },
  {
    "id": "drill-c025",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Tc"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Second pair + gutshot — check.",
    "rule": "Second pair on dynamic = check."
  },
  {
    "id": "drill-c026",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "9c"
    ],
    "boardCards": [
      "Kd",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Second pair + gutshot — check.",
    "rule": "Second pair on dynamic = check."
  },
  {
    "id": "drill-c027",
    "heroPos": "BTN",
    "villainPos": "BB",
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
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Second pair + gutshot — check.",
    "rule": "Second pair on dynamic = check."
  },
  {
    "id": "drill-c028",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "Td"
    ],
    "boardCards": [
      "Ks",
      "Jh",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Second pair + OESD — check to realize equity.",
    "rule": "Second pair + draw on dynamic = check."
  },
  {
    "id": "drill-c029",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "9h"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Second pair + gutshot — check.",
    "rule": "Second pair on dynamic = check."
  },
  {
    "id": "drill-c030",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Jd"
    ],
    "boardCards": [
      "Kd",
      "Qc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Second pair — check on dynamic.",
    "rule": "Second pair on dynamic = check."
  },
  {
    "id": "drill-c031",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on dynamic — check.",
    "rule": "Underpairs on dynamic = check."
  },
  {
    "id": "drill-c032",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9d"
    ],
    "boardCards": [
      "Kd",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on dynamic — check.",
    "rule": "Underpairs on dynamic = check."
  },
  {
    "id": "drill-c033",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "Tc"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on dynamic — check.",
    "rule": "Underpairs on dynamic = check."
  },
  {
    "id": "drill-c034",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ks"
    ],
    "boardCards": [
      "Qs",
      "Ts",
      "7d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + two overcards (A and K above Q) = two combo components. Enough equity to call a raise.",
    "rule": "Combo draws (2+ components) on dynamic = bet/call."
  },
  {
    "id": "drill-c035",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Qd"
    ],
    "boardCards": [
      "Kd",
      "Jd",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "NFD on dynamic — check.",
    "rule": "Flush draws on dynamic = check."
  },
  {
    "id": "drill-c036",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jh"
    ],
    "boardCards": [
      "Ah",
      "Qh",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "NFD on dynamic — check.",
    "rule": "Flush draws on dynamic = check."
  },
  {
    "id": "drill-c037",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "7h"
    ],
    "boardCards": [
      "Ks",
      "Th",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD (T-9-8-7, need J or 6) on dynamic — check.",
    "rule": "OESDs on dynamic = check."
  },
  {
    "id": "drill-c038",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Tc"
    ],
    "boardCards": [
      "Qd",
      "Jc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD on dynamic — check.",
    "rule": "OESDs on dynamic = check."
  },
  {
    "id": "drill-c039",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "7s"
    ],
    "boardCards": [
      "Kh",
      "Td",
      "9c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD (T-9-8-7, need J or 6) on dynamic — check.",
    "rule": "OESDs on dynamic = check."
  },
  {
    "id": "drill-c040",
    "heroPos": "BTN",
    "villainPos": "BB",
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
      "8d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped Q-high straight (Q-J-T-9-8) with flush redraw — bet for max value.",
    "rule": "Straights on dynamic = bet/call."
  },
  {
    "id": "drill-c041",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Jd"
    ],
    "boardCards": [
      "Kd",
      "Td",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + OESD = two draw components. Bet and call.",
    "rule": "Combo draws (2+ components) on dynamic = bet/call."
  },
  {
    "id": "drill-c042",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Th"
    ],
    "boardCards": [
      "Ah",
      "Jh",
      "9c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "NFD + gutshot to Q — but gutshot is not one of the 4 combo components (FD/OESD/pair/two overcards). Single qualifying draw only.",
    "rule": "Single draws on dynamic = check."
  },
  {
    "id": "drill-c043",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "9h"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard — check.",
    "rule": "Weak draws on dynamic = check."
  },
  {
    "id": "drill-c044",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "9c"
    ],
    "boardCards": [
      "Kd",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot — check.",
    "rule": "Weak draws on dynamic = check."
  },
  {
    "id": "drill-c045",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Qc"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard — check.",
    "rule": "Weak draws on dynamic = check."
  },
  {
    "id": "drill-c046",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Tc"
    ],
    "boardCards": [
      "Ks",
      "Jh",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard — check.",
    "rule": "Weak draws on dynamic = check."
  },
  {
    "id": "drill-c047",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "9c"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard — check.",
    "rule": "Weak draws on dynamic = check."
  },
  {
    "id": "drill-c048",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Tc"
    ],
    "boardCards": [
      "Kd",
      "Qc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot — check.",
    "rule": "Weak draws on dynamic = check."
  },
  {
    "id": "drill-c049",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5d"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair is air on dynamic.",
    "rule": "Small pairs on dynamic = give up."
  },
  {
    "id": "drill-c050",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4c"
    ],
    "boardCards": [
      "Kd",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair is air on dynamic.",
    "rule": "Small pairs on dynamic = give up."
  },
  {
    "id": "drill-c051",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "6d"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair is air on dynamic.",
    "rule": "Small pairs on dynamic = give up."
  },
  {
    "id": "drill-c052",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5c"
    ],
    "boardCards": [
      "Ks",
      "Jh",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair is air on dynamic.",
    "rule": "Small pairs on dynamic = give up."
  },
  {
    "id": "drill-c053",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3s",
      "3d"
    ],
    "boardCards": [
      "Qh",
      "Td",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair is air on dynamic.",
    "rule": "Small pairs on dynamic = give up."
  },
  {
    "id": "drill-c054",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4d"
    ],
    "boardCards": [
      "Kd",
      "Qc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair is air on dynamic.",
    "rule": "Small pairs on dynamic = give up."
  },
  {
    "id": "drill-c055",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "7h"
    ],
    "boardCards": [
      "Qs",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector missed — air.",
    "rule": "Missed connectors on dynamic = check."
  },
  {
    "id": "drill-c056",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "Kd",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector missed — air.",
    "rule": "Missed connectors on dynamic = check."
  },
  {
    "id": "drill-c057",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7s",
      "6s"
    ],
    "boardCards": [
      "Ah",
      "Jd",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector missed — air.",
    "rule": "Missed connectors on dynamic = check."
  },
  {
    "id": "drill-d001",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ac"
    ],
    "boardCards": [
      "9s",
      "9d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board — monster.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d002",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ad"
    ],
    "boardCards": [
      "8h",
      "8d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d003",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "7d",
      "7c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d004",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qd"
    ],
    "boardCards": [
      "6s",
      "6h",
      "3d"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d005",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "5d",
      "5c",
      "2h"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d006",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "Td"
    ],
    "boardCards": [
      "4h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d007",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "9s",
      "9d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d008",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qd"
    ],
    "boardCards": [
      "8h",
      "8d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d009",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "7d",
      "7c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d010",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ac"
    ],
    "boardCards": [
      "Ks",
      "Kd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on high paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d011",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "Qh",
      "Qd",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on high paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d012",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ad"
    ],
    "boardCards": [
      "Jd",
      "Jc",
      "4s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on high paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d013",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9c"
    ],
    "boardCards": [
      "9s",
      "9d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Quads — obvious bet/call.",
    "rule": "Quads = bet/call."
  },
  {
    "id": "drill-d014",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "8c"
    ],
    "boardCards": [
      "8h",
      "8d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Quads — obvious bet/call.",
    "rule": "Quads = bet/call."
  },
  {
    "id": "drill-d015",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3h",
      "3d"
    ],
    "boardCards": [
      "9s",
      "9d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Full house — monster.",
    "rule": "Full house = bet/call."
  },
  {
    "id": "drill-d016",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4s",
      "4d"
    ],
    "boardCards": [
      "8h",
      "8d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Full house — monster.",
    "rule": "Full house = bet/call."
  },
  {
    "id": "drill-d017",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2h",
      "2d"
    ],
    "boardCards": [
      "7d",
      "7c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Full house — monster.",
    "rule": "Full house = bet/call."
  },
  {
    "id": "drill-d018",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "7d"
    ],
    "boardCards": [
      "Ks",
      "Kd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Full house — monster.",
    "rule": "Full house = bet/call."
  },
  {
    "id": "drill-d019",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "9s",
      "9d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair below trips — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d020",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "Ks",
      "Kd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on high paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d021",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "Qh",
      "Qd",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d022",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9d"
    ],
    "boardCards": [
      "Jd",
      "Jc",
      "4s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d023",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "8d"
    ],
    "boardCards": [
      "Th",
      "Td",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d024",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "8d"
    ],
    "boardCards": [
      "9s",
      "9d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d025",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "7d"
    ],
    "boardCards": [
      "8h",
      "8d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d026",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "6d"
    ],
    "boardCards": [
      "7d",
      "7c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d027",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5d"
    ],
    "boardCards": [
      "6s",
      "6h",
      "3d"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d028",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qc"
    ],
    "boardCards": [
      "Ks",
      "Kd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A-high on paired board — check for showdown.",
    "rule": "A-high on paired = check."
  },
  {
    "id": "drill-d029",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "Qh",
      "Qd",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK on paired board — check.",
    "rule": "A-high on paired = check."
  },
  {
    "id": "drill-d030",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qc"
    ],
    "boardCards": [
      "Jd",
      "Jc",
      "4s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A-high on paired board — check.",
    "rule": "A-high on paired = check."
  },
  {
    "id": "drill-d031",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ts"
    ],
    "boardCards": [
      "9s",
      "9d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A-high + backdoor — check.",
    "rule": "A-high on paired = check."
  },
  {
    "id": "drill-d032",
    "heroPos": "BTN",
    "villainPos": "BB",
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
      "4c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A-high on paired board — check.",
    "rule": "A-high on paired = check."
  },
  {
    "id": "drill-d033",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qh"
    ],
    "boardCards": [
      "7d",
      "7c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "K-high on paired board — check.",
    "rule": "K-high on paired = check."
  },
  {
    "id": "drill-d034",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Td"
    ],
    "boardCards": [
      "6s",
      "6h",
      "3d"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A-high on paired board — check.",
    "rule": "A-high on paired = check."
  },
  {
    "id": "drill-d035",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jh"
    ],
    "boardCards": [
      "5d",
      "5c",
      "2h"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "K-high on paired board — check.",
    "rule": "K-high on paired = check."
  },
  {
    "id": "drill-d036",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Qc"
    ],
    "boardCards": [
      "4h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A-high on paired board — check.",
    "rule": "A-high on paired = check."
  },
  {
    "id": "drill-d037",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qd"
    ],
    "boardCards": [
      "9s",
      "9d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "K-high on paired board — air.",
    "rule": "Broadway on paired = check."
  },
  {
    "id": "drill-d038",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Jh"
    ],
    "boardCards": [
      "8h",
      "8d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Q-high on paired board — air.",
    "rule": "Broadway on paired = check."
  },
  {
    "id": "drill-d039",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Td"
    ],
    "boardCards": [
      "7d",
      "7c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "J-high on paired board — air.",
    "rule": "Broadway on paired = check."
  },
  {
    "id": "drill-d040",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jd"
    ],
    "boardCards": [
      "6s",
      "6h",
      "3d"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "K-high on paired board — air.",
    "rule": "Broadway on paired = check."
  },
  {
    "id": "drill-d041",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Tc"
    ],
    "boardCards": [
      "5d",
      "5c",
      "2h"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Q-high on paired board — air.",
    "rule": "Broadway on paired = check."
  },
  {
    "id": "drill-d042",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Tc"
    ],
    "boardCards": [
      "4h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "J-high on paired board — air.",
    "rule": "Broadway on paired = check."
  },
  {
    "id": "drill-d043",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "9s",
      "9d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector on paired — air.",
    "rule": "Small suited on paired = check."
  },
  {
    "id": "drill-d044",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "5s"
    ],
    "boardCards": [
      "8h",
      "8d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector on paired — air.",
    "rule": "Small suited on paired = check."
  },
  {
    "id": "drill-d045",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9s"
    ],
    "boardCards": [
      "7d",
      "7c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector on paired — air.",
    "rule": "Small suited on paired = check."
  },
  {
    "id": "drill-a061",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "5s"
    ],
    "boardCards": [
      "6h",
      "5d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two on very low connected.",
    "rule": "Top two on low = bet/call."
  },
  {
    "id": "drill-a062",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "5s",
      "4h",
      "3d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-a063",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "7s"
    ],
    "boardCards": [
      "6d",
      "5c",
      "4h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-a064",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "8s"
    ],
    "boardCards": [
      "9h",
      "8d",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two pair.",
    "rule": "Top two on low = bet/call."
  },
  {
    "id": "drill-a065",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "6d"
    ],
    "boardCards": [
      "8s",
      "6h",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two pair.",
    "rule": "Top two on low = bet/call."
  },
  {
    "id": "drill-a066",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "7d",
      "6c",
      "4s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two pair.",
    "rule": "Top two on low = bet/call."
  },
  {
    "id": "drill-a067",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "5h"
    ],
    "boardCards": [
      "9s",
      "7h",
      "6d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-a068",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "6h"
    ],
    "boardCards": [
      "8d",
      "7c",
      "5s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-a069",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "5s"
    ],
    "boardCards": [
      "7h",
      "6d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-a070",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Tc"
    ],
    "boardCards": [
      "9d",
      "8c",
      "6s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair on gappy low board — check.",
    "rule": "Overpairs on low = check."
  },
  {
    "id": "drill-a071",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "8h",
      "7d",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair on low board — check.",
    "rule": "Overpairs on low = check."
  },
  {
    "id": "drill-a072",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qd"
    ],
    "boardCards": [
      "7s",
      "6h",
      "4d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair on low board — check.",
    "rule": "Overpairs on low = check."
  },
  {
    "id": "drill-a073",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "6d",
      "5c",
      "4h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair on very low board — check.",
    "rule": "Overpairs on low = check."
  },
  {
    "id": "drill-a074",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ad"
    ],
    "boardCards": [
      "5h",
      "4d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair on wheel board — check.",
    "rule": "Overpairs on low = check."
  },
  {
    "id": "drill-a075",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "9h",
      "8d",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK is air on gappy low.",
    "rule": "AK on low = air."
  },
  {
    "id": "drill-a076",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "Kc"
    ],
    "boardCards": [
      "8s",
      "7h",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK is air.",
    "rule": "AK on low = air."
  },
  {
    "id": "drill-a077",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qh"
    ],
    "boardCards": [
      "7d",
      "6c",
      "4s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AQ is air.",
    "rule": "AQ on low = air."
  },
  {
    "id": "drill-a078",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qd"
    ],
    "boardCards": [
      "6h",
      "5d",
      "3c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KQ is air.",
    "rule": "KQ on low = air."
  },
  {
    "id": "drill-a079",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "7d"
    ],
    "boardCards": [
      "9s",
      "8h",
      "6d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard — check.",
    "rule": "Weak draws on low = check."
  },
  {
    "id": "drill-a080",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "6s"
    ],
    "boardCards": [
      "8d",
      "7c",
      "5s"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard — check.",
    "rule": "Weak draws on low = check."
  },
  {
    "id": "drill-b076",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Jd"
    ],
    "boardCards": [
      "As",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AJ on Axx — bet/fold.",
    "rule": "TP medium kicker on dry = bet/fold."
  },
  {
    "id": "drill-b077",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "Th"
    ],
    "boardCards": [
      "Ad",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AT on Axx — bet/fold.",
    "rule": "TP medium kicker on dry = bet/fold."
  },
  {
    "id": "drill-b078",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "9d"
    ],
    "boardCards": [
      "Ah",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "A9 on Axx — bet/fold.",
    "rule": "TP weak kicker on dry = bet/fold."
  },
  {
    "id": "drill-b079",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jd"
    ],
    "boardCards": [
      "Ks",
      "5d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KJ on Kxx — bet/fold.",
    "rule": "TP medium kicker on dry = bet/fold."
  },
  {
    "id": "drill-b080",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Th"
    ],
    "boardCards": [
      "Kd",
      "6c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KT on Kxx — bet/fold.",
    "rule": "TP weak kicker on dry = bet/fold."
  },
  {
    "id": "drill-b081",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "9d"
    ],
    "boardCards": [
      "Kh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "K9 on Kxx — bet/fold.",
    "rule": "TP weak kicker on dry = bet/fold."
  },
  {
    "id": "drill-b082",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Jd"
    ],
    "boardCards": [
      "Qs",
      "5d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "QJ on Qxx — bet/fold.",
    "rule": "TP medium kicker on dry = bet/fold."
  },
  {
    "id": "drill-b083",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qc",
      "Th"
    ],
    "boardCards": [
      "Qd",
      "6c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "QT on Qxx — bet/fold.",
    "rule": "TP weak kicker on dry = bet/fold."
  },
  {
    "id": "drill-b084",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "9d"
    ],
    "boardCards": [
      "Qh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Q9 on Qxx — bet/fold.",
    "rule": "TP weak kicker on dry = bet/fold."
  },
  {
    "id": "drill-b085",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Qd"
    ],
    "boardCards": [
      "Js",
      "5d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "QJ on Jxx — strong kicker.",
    "rule": "TP strong kicker on dry = bet/call."
  },
  {
    "id": "drill-b086",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "Kh"
    ],
    "boardCards": [
      "Jd",
      "6c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KJ on Jxx — strong kicker.",
    "rule": "TP strong kicker on dry = bet/call."
  },
  {
    "id": "drill-b087",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Js",
      "Ad"
    ],
    "boardCards": [
      "Jh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AJ on Jxx — top kicker.",
    "rule": "TP top kicker on dry = bet/call."
  },
  {
    "id": "drill-b088",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Qd"
    ],
    "boardCards": [
      "Ts",
      "5d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "QT on Txx — strong kicker.",
    "rule": "TP strong kicker on dry = bet/call."
  },
  {
    "id": "drill-b089",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Tc",
      "Kh"
    ],
    "boardCards": [
      "Td",
      "6c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KT on Txx — strong kicker.",
    "rule": "TP strong kicker on dry = bet/call."
  },
  {
    "id": "drill-b090",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "Ad"
    ],
    "boardCards": [
      "Th",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AT on Txx — top kicker.",
    "rule": "TP top kicker on dry = bet/call."
  },
  {
    "id": "drill-b091",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "As",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KK on Axx — big pair below the ace, still strong enough to bet/call.",
    "rule": "Big pair on Axx = bet/call."
  },
  {
    "id": "drill-b092",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qd"
    ],
    "boardCards": [
      "Ad",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "QQ on Axx — bet for value vs worse pairs.",
    "rule": "Big pair on Axx = bet/call."
  },
  {
    "id": "drill-b093",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "Ah",
      "9d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "JJ on Axx — bet/call.",
    "rule": "Big pair on Axx = bet/call."
  },
  {
    "id": "drill-b094",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ad"
    ],
    "boardCards": [
      "Ks",
      "7d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AA on Kxx — monster.",
    "rule": "AA on dry = bet/call."
  },
  {
    "id": "drill-b095",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ac"
    ],
    "boardCards": [
      "Kd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AA on Kxx — bet/call.",
    "rule": "AA on dry = bet/call."
  },
  {
    "id": "drill-c058",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Kc"
    ],
    "boardCards": [
      "Kh",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dynamic.",
    "rule": "Sets on dynamic = bet/call."
  },
  {
    "id": "drill-c059",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qc"
    ],
    "boardCards": [
      "Qd",
      "Tc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dynamic.",
    "rule": "Sets on dynamic = bet/call."
  },
  {
    "id": "drill-c060",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ac"
    ],
    "boardCards": [
      "Ah",
      "Td",
      "9c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dynamic.",
    "rule": "Sets on dynamic = bet/call."
  },
  {
    "id": "drill-c061",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jh"
    ],
    "boardCards": [
      "Kh",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two on dynamic.",
    "rule": "Two pair on dynamic = bet/call."
  },
  {
    "id": "drill-c062",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Td"
    ],
    "boardCards": [
      "Qd",
      "Tc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two on dynamic.",
    "rule": "Two pair on dynamic = bet/call."
  },
  {
    "id": "drill-c063",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Th"
    ],
    "boardCards": [
      "Ah",
      "Td",
      "9c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two on dynamic.",
    "rule": "Two pair on dynamic = bet/call."
  },
  {
    "id": "drill-c064",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "9c"
    ],
    "boardCards": [
      "Kh",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "TP weak kicker on dynamic — check.",
    "rule": "TP weak on dynamic = check."
  },
  {
    "id": "drill-c065",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "9h"
    ],
    "boardCards": [
      "Qd",
      "Tc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "TP weak kicker on dynamic — check.",
    "rule": "TP weak on dynamic = check."
  },
  {
    "id": "drill-c066",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "8h"
    ],
    "boardCards": [
      "Ah",
      "Td",
      "9c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "TP weak kicker on dynamic — check.",
    "rule": "TP weak on dynamic = check."
  },
  {
    "id": "drill-c067",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Th"
    ],
    "boardCards": [
      "Kh",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD on dynamic — check.",
    "rule": "OESDs on dynamic = check."
  },
  {
    "id": "drill-c068",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "7h"
    ],
    "boardCards": [
      "Qd",
      "Tc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD (T-9-8-7, need J or 6) on dynamic — check.",
    "rule": "OESDs on dynamic = check."
  },
  {
    "id": "drill-c069",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jh"
    ],
    "boardCards": [
      "Ah",
      "Td",
      "9c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot on dynamic — check.",
    "rule": "Gutshots on dynamic = check."
  },
  {
    "id": "drill-c070",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5d"
    ],
    "boardCards": [
      "Kh",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair on dynamic — air.",
    "rule": "Small pairs on dynamic = check."
  },
  {
    "id": "drill-c071",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "6d"
    ],
    "boardCards": [
      "Qd",
      "Tc",
      "8s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair on dynamic — air.",
    "rule": "Small pairs on dynamic = check."
  },
  {
    "id": "drill-c072",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4d"
    ],
    "boardCards": [
      "Ah",
      "Td",
      "9c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair on dynamic — air.",
    "rule": "Small pairs on dynamic = check."
  },
  {
    "id": "drill-d046",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ad"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d047",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "Js",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d048",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ad"
    ],
    "boardCards": [
      "Qs",
      "Qd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired board.",
    "rule": "Overpairs on paired = bet/call."
  },
  {
    "id": "drill-d049",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9d"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d050",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "Js",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d051",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "Qs",
      "Qd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired board — check.",
    "rule": "Underpairs on paired = check."
  },
  {
    "id": "drill-d052",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK on paired board — check.",
    "rule": "AK on paired = check."
  },
  {
    "id": "drill-d053",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qd"
    ],
    "boardCards": [
      "Js",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AQ on paired board — check.",
    "rule": "AQ on paired = check."
  },
  {
    "id": "drill-d054",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jd"
    ],
    "boardCards": [
      "Qs",
      "Qd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KJ on paired board — check.",
    "rule": "KJ on paired = check."
  },
  {
    "id": "drill-d055",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "7h"
    ],
    "boardCards": [
      "Ts",
      "Td",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector on paired — air.",
    "rule": "Small suited on paired = check."
  },
  {
    "id": "drill-d056",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "Js",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector on paired — air.",
    "rule": "Small suited on paired = check."
  },
  {
    "id": "drill-d057",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "9h"
    ],
    "boardCards": [
      "Qs",
      "Qd",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector on paired — air.",
    "rule": "Small suited on paired = check."
  },
  {
    "id": "drill-a081",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "6d"
    ],
    "boardCards": [
      "9d",
      "8h",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Bottom pair on connected — check.",
    "rule": "Bottom pair on low = check."
  },
  {
    "id": "drill-a082",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5c"
    ],
    "boardCards": [
      "8s",
      "7d",
      "6h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair below board — check.",
    "rule": "Small pairs on low = check."
  },
  {
    "id": "drill-a083",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4s",
      "4h"
    ],
    "boardCards": [
      "7h",
      "6c",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair + gutshot — check.",
    "rule": "Small pairs on low = check."
  },
  {
    "id": "drill-a084",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qh"
    ],
    "boardCards": [
      "9c",
      "8d",
      "7h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Two overs on connected — air.",
    "rule": "Overcards on low = check."
  },
  {
    "id": "drill-a085",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "Jd"
    ],
    "boardCards": [
      "8h",
      "7c",
      "6d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Two overs on connected — air.",
    "rule": "Overcards on low = check."
  },
  {
    "id": "drill-a086",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Jh"
    ],
    "boardCards": [
      "7d",
      "6h",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AJ on low connected — air.",
    "rule": "AJ on low = check."
  },
  {
    "id": "drill-a087",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "4c"
    ],
    "boardCards": [
      "9s",
      "8c",
      "7d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited ace on connected — air.",
    "rule": "Suited aces on low = check."
  },
  {
    "id": "drill-a088",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "2s"
    ],
    "boardCards": [
      "8d",
      "7h",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A2s on connected — air.",
    "rule": "Suited aces on low = check."
  },
  {
    "id": "drill-a089",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "3h"
    ],
    "boardCards": [
      "7c",
      "6d",
      "5h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A3s on connected — air.",
    "rule": "Suited aces on low = check."
  },
  {
    "id": "drill-a090",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9c",
      "7c"
    ],
    "boardCards": [
      "9h",
      "8d",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair + gutshot — check.",
    "rule": "TP + gutshot on low = check."
  },
  {
    "id": "drill-a091",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "6d"
    ],
    "boardCards": [
      "8c",
      "7h",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair + gutshot — check.",
    "rule": "TP + gutshot on low = check."
  },
  {
    "id": "drill-a092",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "5h"
    ],
    "boardCards": [
      "7d",
      "6c",
      "4h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Top pair + gutshot — check.",
    "rule": "TP + gutshot on low = check."
  },
  {
    "id": "drill-a093",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8c",
      "8d"
    ],
    "boardCards": [
      "9s",
      "7h",
      "6d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Middle pair + OESD — check.",
    "rule": "Pair + draw on low = check."
  },
  {
    "id": "drill-a094",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7s",
      "7h"
    ],
    "boardCards": [
      "8d",
      "6c",
      "5h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Middle pair + OESD — check.",
    "rule": "Pair + draw on low = check."
  },
  {
    "id": "drill-a095",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "6d"
    ],
    "boardCards": [
      "7h",
      "5d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Middle pair + OESD — check.",
    "rule": "Pair + draw on low = check."
  },
  {
    "id": "drill-a096",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Ts"
    ],
    "boardCards": [
      "9c",
      "8h",
      "7d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD (T-9-8-7, need J or 6) with overcard — check.",
    "rule": "OESD on low = check."
  },
  {
    "id": "drill-a097",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "9d"
    ],
    "boardCards": [
      "8s",
      "7c",
      "6h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD (9-8-7-6, need T or 5) with overcard — check.",
    "rule": "OESD on low = check."
  },
  {
    "id": "drill-a098",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "8s"
    ],
    "boardCards": [
      "7d",
      "6h",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD (8-7-6-5, need 9 or 4) with overcard — check.",
    "rule": "OESD on low = check."
  },
  {
    "id": "drill-a099",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Tc"
    ],
    "boardCards": [
      "9h",
      "8c",
      "6d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair on gappy board — check.",
    "rule": "Overpairs on low = check."
  },
  {
    "id": "drill-a100",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "9h"
    ],
    "boardCards": [
      "8d",
      "7h",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Overpair on gappy board — check.",
    "rule": "Overpairs on low = check."
  },
  {
    "id": "drill-a101",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7d",
      "7c"
    ],
    "boardCards": [
      "9s",
      "8d",
      "7h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on connected board.",
    "rule": "Sets on low = bet/call."
  },
  {
    "id": "drill-a102",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7s",
      "7h"
    ],
    "boardCards": [
      "8h",
      "7c",
      "6d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on connected.",
    "rule": "Sets on low = bet/call."
  },
  {
    "id": "drill-a103",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "6d"
    ],
    "boardCards": [
      "7d",
      "6h",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on connected.",
    "rule": "Sets on low = bet/call."
  },
  {
    "id": "drill-a104",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "6c"
    ],
    "boardCards": [
      "9c",
      "8d",
      "6h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on connected.",
    "rule": "Sets on low = bet/call."
  },
  {
    "id": "drill-a105",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5c",
      "5h"
    ],
    "boardCards": [
      "8s",
      "7h",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on connected.",
    "rule": "Sets on low = bet/call."
  },
  {
    "id": "drill-a106",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "6d"
    ],
    "boardCards": [
      "9h",
      "8c",
      "7d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-a107",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9c",
      "5c"
    ],
    "boardCards": [
      "8d",
      "7h",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-a108",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "4h"
    ],
    "boardCards": [
      "7c",
      "6d",
      "5h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-a109",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9d",
      "6s"
    ],
    "boardCards": [
      "9s",
      "8h",
      "6d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Two pair on gappy board.",
    "rule": "Two pair on low = bet/call."
  },
  {
    "id": "drill-a110",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "5c"
    ],
    "boardCards": [
      "8c",
      "7d",
      "5h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Two pair on gappy board.",
    "rule": "Two pair on low = bet/call."
  },
  {
    "id": "drill-a111",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7d",
      "4h"
    ],
    "boardCards": [
      "7h",
      "6c",
      "4d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Two pair on gappy board.",
    "rule": "Two pair on low = bet/call."
  },
  {
    "id": "drill-a112",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Td"
    ],
    "boardCards": [
      "9d",
      "8h",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard — check.",
    "rule": "Gutshots on low = check."
  },
  {
    "id": "drill-a113",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "9d"
    ],
    "boardCards": [
      "8c",
      "7d",
      "6h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard — check.",
    "rule": "Gutshots on low = check."
  },
  {
    "id": "drill-a114",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "8h"
    ],
    "boardCards": [
      "7h",
      "6c",
      "5d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard — check.",
    "rule": "Gutshots on low = check."
  },
  {
    "id": "drill-a115",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jd"
    ],
    "boardCards": [
      "9s",
      "8d",
      "7h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Two overs — air.",
    "rule": "Two overs on low = air."
  },
  {
    "id": "drill-a116",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Tc"
    ],
    "boardCards": [
      "8h",
      "7c",
      "6d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "QT is air.",
    "rule": "QT on low = air."
  },
  {
    "id": "drill-a117",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Jh"
    ],
    "boardCards": [
      "7d",
      "6h",
      "5c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KJ is air.",
    "rule": "KJ on low = air."
  },
  {
    "id": "drill-a118",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Kd"
    ],
    "boardCards": [
      "9c",
      "8h",
      "6d"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK is air.",
    "rule": "AK on low = air."
  },
  {
    "id": "drill-a119",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qc"
    ],
    "boardCards": [
      "8d",
      "7c",
      "5h"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AQ is air.",
    "rule": "AQ on low = air."
  },
  {
    "id": "drill-a120",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Qh"
    ],
    "boardCards": [
      "7h",
      "6d",
      "4c"
    ],
    "situationPrompt": "BB checks to you on a low, connected board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KQ is air.",
    "rule": "KQ on low = air."
  },
  {
    "id": "drill-b096",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "As",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "TPTK on Axx.",
    "rule": "TPTK = bet/call."
  },
  {
    "id": "drill-b097",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ac",
      "Kh"
    ],
    "boardCards": [
      "Ad",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "TPTK on Axx.",
    "rule": "TPTK = bet/call."
  },
  {
    "id": "drill-b098",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Kc"
    ],
    "boardCards": [
      "Ah",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "TPTK on Axx.",
    "rule": "TPTK = bet/call."
  },
  {
    "id": "drill-b099",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qd"
    ],
    "boardCards": [
      "Ks",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Strong TP on Kxx.",
    "rule": "Strong TP = bet/call."
  },
  {
    "id": "drill-b100",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Qh"
    ],
    "boardCards": [
      "Kd",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Strong TP on Kxx.",
    "rule": "Strong TP = bet/call."
  },
  {
    "id": "drill-b101",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Qc"
    ],
    "boardCards": [
      "Kh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Strong TP on Kxx.",
    "rule": "Strong TP = bet/call."
  },
  {
    "id": "drill-b102",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Kd"
    ],
    "boardCards": [
      "Qs",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Strong TP on Qxx.",
    "rule": "Strong TP = bet/call."
  },
  {
    "id": "drill-b103",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qc",
      "Kh"
    ],
    "boardCards": [
      "Qd",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Strong TP on Qxx.",
    "rule": "Strong TP = bet/call."
  },
  {
    "id": "drill-b104",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "Kc"
    ],
    "boardCards": [
      "Qh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Strong TP on Qxx.",
    "rule": "Strong TP = bet/call."
  },
  {
    "id": "drill-b105",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Ad"
    ],
    "boardCards": [
      "Js",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AJ on Jxx.",
    "rule": "TPTK = bet/call."
  },
  {
    "id": "drill-b106",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jc",
      "Ah"
    ],
    "boardCards": [
      "Jd",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AJ on Jxx.",
    "rule": "TPTK = bet/call."
  },
  {
    "id": "drill-b107",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Js",
      "Ac"
    ],
    "boardCards": [
      "Jh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AJ on Jxx.",
    "rule": "TPTK = bet/call."
  },
  {
    "id": "drill-b108",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Ad"
    ],
    "boardCards": [
      "Ts",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AT on Txx.",
    "rule": "TPTK = bet/call."
  },
  {
    "id": "drill-b109",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Tc",
      "Ah"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AT on Txx.",
    "rule": "TPTK = bet/call."
  },
  {
    "id": "drill-b110",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "Ac"
    ],
    "boardCards": [
      "Th",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AT on Txx.",
    "rule": "TPTK = bet/call."
  },
  {
    "id": "drill-b111",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "6c"
    ],
    "boardCards": [
      "As",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Set on Axx.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-b112",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5d"
    ],
    "boardCards": [
      "Kd",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Set on Kxx.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-b113",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4c"
    ],
    "boardCards": [
      "Qh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Set on Qxx.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-b114",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "2h",
      "2d"
    ],
    "boardCards": [
      "Js",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on Jxx.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-b115",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3h",
      "3c"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on Txx.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-b116",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4c"
    ],
    "boardCards": [
      "9h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on 9xx.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-b117",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Qs"
    ],
    "boardCards": [
      "As",
      "6s",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + two overs on Axx.",
    "rule": "NFD + overs = bet/call."
  },
  {
    "id": "drill-b118",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "Qd"
    ],
    "boardCards": [
      "Kd",
      "5d",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + overcard on Kxx.",
    "rule": "NFD + overs = bet/call."
  },
  {
    "id": "drill-b119",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kh"
    ],
    "boardCards": [
      "Qh",
      "4h",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + two overs on Qxx.",
    "rule": "NFD + overs = bet/call."
  },
  {
    "id": "drill-b120",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ks"
    ],
    "boardCards": [
      "Js",
      "6s",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + two overs on Jxx.",
    "rule": "NFD + overs = bet/call."
  },
  {
    "id": "drill-b121",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Qs"
    ],
    "boardCards": [
      "Ts",
      "4s",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "NFD + overs on Txx.",
    "rule": "NFD + overs = bet/call."
  },
  {
    "id": "drill-b122",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "8d"
    ],
    "boardCards": [
      "As",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "A8 on Axx — bet/fold.",
    "rule": "TP weak kicker = bet/fold."
  },
  {
    "id": "drill-b123",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "8h"
    ],
    "boardCards": [
      "Kd",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "K8 on Kxx — bet/fold.",
    "rule": "TP weak kicker = bet/fold."
  },
  {
    "id": "drill-b124",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "8c"
    ],
    "boardCards": [
      "Qh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Q8 on Qxx — bet/fold.",
    "rule": "TP weak kicker = bet/fold."
  },
  {
    "id": "drill-b125",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "9d"
    ],
    "boardCards": [
      "Js",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "J9 on Jxx — bet/fold.",
    "rule": "TP weak kicker = bet/fold."
  },
  {
    "id": "drill-b126",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Tc",
      "9h"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "T9 on Txx — bet/fold.",
    "rule": "TP weak kicker = bet/fold."
  },
  {
    "id": "drill-b127",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "8c"
    ],
    "boardCards": [
      "9h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "98 on 9xx — bet/fold.",
    "rule": "TP weak kicker = bet/fold."
  },
  {
    "id": "drill-b128",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "9s"
    ],
    "boardCards": [
      "As",
      "6s",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Bare NFD on Axx — bet/fold.",
    "rule": "Bare NFD = bet/fold."
  },
  {
    "id": "drill-b129",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "7d"
    ],
    "boardCards": [
      "Kd",
      "5d",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Bare NFD on Kxx — bet/fold.",
    "rule": "Bare NFD = bet/fold."
  },
  {
    "id": "drill-b130",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "9h"
    ],
    "boardCards": [
      "Qh",
      "4h",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "NFD no overs on Qxx — bet/fold.",
    "rule": "Bare NFD = bet/fold."
  },
  {
    "id": "drill-b131",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jd"
    ],
    "boardCards": [
      "As",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KJ on Axx — bluff, fold to raise.",
    "rule": "Overcards = bet/fold."
  },
  {
    "id": "drill-b132",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Jd"
    ],
    "boardCards": [
      "Kd",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AJ on Kxx — bluff.",
    "rule": "Overcards = bet/fold."
  },
  {
    "id": "drill-b133",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Jh"
    ],
    "boardCards": [
      "Qh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KJ on Qxx — bluff.",
    "rule": "Overcards = bet/fold."
  },
  {
    "id": "drill-b134",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "Js",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AK on Jxx — bluff.",
    "rule": "Overcards = bet/fold."
  },
  {
    "id": "drill-b135",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kc",
      "Qh"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KQ on Txx — bluff.",
    "rule": "Overcards = bet/fold."
  },
  {
    "id": "drill-b136",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Kc"
    ],
    "boardCards": [
      "9h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AK on 9xx — bluff.",
    "rule": "Overcards = bet/fold."
  },
  {
    "id": "drill-b137",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4d"
    ],
    "boardCards": [
      "As",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on Axx — bet once.",
    "rule": "Small pairs on dry = bet/fold."
  },
  {
    "id": "drill-b138",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "6c"
    ],
    "boardCards": [
      "Kd",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on Kxx — bet once.",
    "rule": "Small pairs on dry = bet/fold."
  },
  {
    "id": "drill-b139",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5d"
    ],
    "boardCards": [
      "Qh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on Qxx — bet once.",
    "rule": "Small pairs on dry = bet/fold."
  },
  {
    "id": "drill-b140",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4d"
    ],
    "boardCards": [
      "Js",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on Jxx — bet once.",
    "rule": "Small pairs on dry = bet/fold."
  },
  {
    "id": "drill-b141",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "6d"
    ],
    "boardCards": [
      "Td",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on Txx — bet once.",
    "rule": "Small pairs on dry = bet/fold."
  },
  {
    "id": "drill-b142",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5h",
      "5d"
    ],
    "boardCards": [
      "9h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Small pair on 9xx — bet once.",
    "rule": "Small pairs on dry = bet/fold."
  },
  {
    "id": "drill-b143",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "As",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector missed — check.",
    "rule": "Missed connectors = check."
  },
  {
    "id": "drill-b144",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9s"
    ],
    "boardCards": [
      "Kd",
      "5c",
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector missed — check.",
    "rule": "Missed connectors = check."
  },
  {
    "id": "drill-b145",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "7h"
    ],
    "boardCards": [
      "Qh",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector missed — check.",
    "rule": "Missed connectors = check."
  },
  {
    "id": "drill-b146",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7s",
      "6s"
    ],
    "boardCards": [
      "Js",
      "6d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Bottom pair — borderline check.",
    "rule": "Bottom pair on dry = check."
  },
  {
    "id": "drill-b147",
    "heroPos": "BTN",
    "villainPos": "BB",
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
      "3s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Bottom pair — check.",
    "rule": "Bottom pair on dry = check."
  },
  {
    "id": "drill-b148",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "4h"
    ],
    "boardCards": [
      "9h",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Middle pair — check.",
    "rule": "Middle pair on dry = check."
  },
  {
    "id": "drill-b149",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "8s",
      "4d",
      "2c"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "AK on low dry — bluff.",
    "rule": "AK on low dry = bet/fold."
  },
  {
    "id": "drill-b150",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qh"
    ],
    "boardCards": [
      "7d",
      "3c",
      "2s"
    ],
    "situationPrompt": "BB checks to you on a dry, high-card board. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "KQ on low dry — bluff.",
    "rule": "KQ on low dry = bet/fold."
  },
  {
    "id": "drill-c073",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Ks"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dynamic.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-c074",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Qc"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dynamic.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-c075",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Ad"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dynamic.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-c076",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Jc"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on dynamic.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-c077",
    "heroPos": "BTN",
    "villainPos": "BB",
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
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Middle set on dynamic.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-c078",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "9c"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Bottom set on dynamic.",
    "rule": "Sets = bet/call."
  },
  {
    "id": "drill-c079",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jd"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two on dynamic.",
    "rule": "Two pair = bet/call."
  },
  {
    "id": "drill-c080",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "Td"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two on dynamic.",
    "rule": "Two pair = bet/call."
  },
  {
    "id": "drill-c081",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Jd"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top two on dynamic.",
    "rule": "Two pair = bet/call."
  },
  {
    "id": "drill-c082",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Js"
    ],
    "boardCards": [
      "Kh",
      "Qd",
      "Tc"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped Broadway.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-c083",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "Qd",
      "Jc",
      "Ts"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped Broadway.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-c084",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Td"
    ],
    "boardCards": [
      "Kd",
      "Qh",
      "Jc"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped Broadway.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-c085",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qd"
    ],
    "boardCards": [
      "Jd",
      "Ts",
      "9h"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-c086",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Jh"
    ],
    "boardCards": [
      "Ts",
      "9d",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-c087",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Td"
    ],
    "boardCards": [
      "9h",
      "8d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-c088",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "9c"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "TP weak kicker on dynamic.",
    "rule": "TP weak = check."
  },
  {
    "id": "drill-c089",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qd",
      "9h"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "TP weak kicker on dynamic.",
    "rule": "TP weak = check."
  },
  {
    "id": "drill-c090",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "8c"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "TP weak kicker on dynamic.",
    "rule": "TP weak = check."
  },
  {
    "id": "drill-c091",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Tc"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Second pair + gutshot.",
    "rule": "Second pair = check."
  },
  {
    "id": "drill-c092",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Td",
      "9h"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Second pair + gutshot.",
    "rule": "Second pair = check."
  },
  {
    "id": "drill-c093",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Tc"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Second pair + gutshot.",
    "rule": "Second pair = check."
  },
  {
    "id": "drill-c094",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Td"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD on dynamic.",
    "rule": "OESD = check."
  },
  {
    "id": "drill-c095",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "9h"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD on dynamic.",
    "rule": "OESD = check."
  },
  {
    "id": "drill-c096",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Td"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + overcard.",
    "rule": "Gutshot = check."
  },
  {
    "id": "drill-c097",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "9d"
    ],
    "boardCards": [
      "Kd",
      "Jd",
      "6c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "NFD on dynamic — A is overcard but only one (not two). Single qualifying component.",
    "rule": "NFD alone on dynamic = check."
  },
  {
    "id": "drill-c098",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ad",
      "7d"
    ],
    "boardCards": [
      "Qd",
      "Td",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "NFD on dynamic — A is overcard but only one. Single qualifying component.",
    "rule": "NFD alone on dynamic = check."
  },
  {
    "id": "drill-c099",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "6h"
    ],
    "boardCards": [
      "Kh",
      "Qh",
      "8d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Flush draw on dynamic — no overcards, no pair, no OESD. Single draw.",
    "rule": "Single draws on dynamic = check."
  },
  {
    "id": "drill-c100",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5s",
      "5d"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair on dynamic — air.",
    "rule": "Small pairs = check."
  },
  {
    "id": "drill-c101",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "4h",
      "4d"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair on dynamic — air.",
    "rule": "Small pairs = check."
  },
  {
    "id": "drill-c102",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "3s",
      "3d"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Small pair on dynamic — air.",
    "rule": "Small pairs = check."
  },
  {
    "id": "drill-c103",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qd"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AQ with gutshot.",
    "rule": "AQ no pair = check."
  },
  {
    "id": "drill-c104",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Jh"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KJ with gutshot.",
    "rule": "KJ no pair = check."
  },
  {
    "id": "drill-c105",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kd",
      "Qh"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KQ with gutshot.",
    "rule": "KQ no pair = check."
  },
  {
    "id": "drill-c106",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "7h"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot — check.",
    "rule": "Gutshots = check."
  },
  {
    "id": "drill-c107",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8d",
      "6d"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot — check.",
    "rule": "Gutshots = check."
  },
  {
    "id": "drill-c108",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "6h"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "No equity — check.",
    "rule": "Air = check."
  },
  {
    "id": "drill-c109",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9s"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Gutshot + pair outs.",
    "rule": "Gutshots = check."
  },
  {
    "id": "drill-c110",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9s",
      "8s"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD on dynamic.",
    "rule": "OESD = check."
  },
  {
    "id": "drill-c111",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Tc"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD on dynamic.",
    "rule": "OESD = check."
  },
  {
    "id": "drill-c112",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "5h"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Air — check.",
    "rule": "Air = check."
  },
  {
    "id": "drill-c113",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "5d",
      "4d"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Air — check.",
    "rule": "Air = check."
  },
  {
    "id": "drill-c114",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6s",
      "5s"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Air — check.",
    "rule": "Air = check."
  },
  {
    "id": "drill-c115",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ad"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AA on dynamic.",
    "rule": "AA = bet/call."
  },
  {
    "id": "drill-c116",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KK on dynamic.",
    "rule": "Big overpairs = bet/call."
  },
  {
    "id": "drill-c117",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KK below A on dynamic — still strong.",
    "rule": "KK = bet/call."
  },
  {
    "id": "drill-c118",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qd"
    ],
    "boardCards": [
      "Kd",
      "Jh",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "QQ on dynamic.",
    "rule": "QQ = bet/call."
  },
  {
    "id": "drill-c119",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "7s"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "check",
    "explanation": "JJ below Q — medium strength.",
    "rule": "JJ on Qxx dynamic = check."
  },
  {
    "id": "drill-c120",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qd"
    ],
    "boardCards": [
      "Ah",
      "Jc",
      "9d"
    ],
    "situationPrompt": "BB checks to you on a dynamic broadway board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "QQ below A — still strong.",
    "rule": "QQ = bet/call."
  },
  {
    "id": "drill-d058",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ad"
    ],
    "boardCards": [
      "3s",
      "3d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d059",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "4h",
      "4d",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d060",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Qd"
    ],
    "boardCards": [
      "5d",
      "5c",
      "9s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d061",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "6s",
      "6h",
      "Tc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d062",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "7d",
      "7c",
      "Jh"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d063",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ad"
    ],
    "boardCards": [
      "8s",
      "8d",
      "Qc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d064",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "As",
      "Ad",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KK on AA board — big pair makes strong two pair (AAKK). Only trips/quads beat you.",
    "rule": "KK on AAx = bet/call."
  },
  {
    "id": "drill-d065",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Ad"
    ],
    "boardCards": [
      "Ks",
      "Kd",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AA on KK board — monster.",
    "rule": "AA on KKx = bet/call."
  },
  {
    "id": "drill-d066",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "Qs",
      "Qd",
      "9c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KK on QQ board.",
    "rule": "KK on QQx = bet/call."
  },
  {
    "id": "drill-d067",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "7d"
    ],
    "boardCards": [
      "3s",
      "3d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Full house.",
    "rule": "Full house = bet/call."
  },
  {
    "id": "drill-d068",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "8d"
    ],
    "boardCards": [
      "4h",
      "4d",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Full house.",
    "rule": "Full house = bet/call."
  },
  {
    "id": "drill-d069",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9c"
    ],
    "boardCards": [
      "5d",
      "5c",
      "9s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Full house.",
    "rule": "Full house = bet/call."
  },
  {
    "id": "drill-d070",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "6s",
      "6h",
      "Tc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Full house.",
    "rule": "Full house = bet/call."
  },
  {
    "id": "drill-d071",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Jc"
    ],
    "boardCards": [
      "7d",
      "7c",
      "Jh"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Full house.",
    "rule": "Full house = bet/call."
  },
  {
    "id": "drill-d072",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "Qd"
    ],
    "boardCards": [
      "8s",
      "8d",
      "Qc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Full house.",
    "rule": "Full house = bet/call."
  },
  {
    "id": "drill-d073",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "3s",
      "3d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on low paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d074",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9d"
    ],
    "boardCards": [
      "4h",
      "4d",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on low paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d075",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "5d",
      "5c",
      "9s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on low paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d076",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9d"
    ],
    "boardCards": [
      "3s",
      "3d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on low paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d077",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "4h",
      "4d",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on low paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d078",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Jd"
    ],
    "boardCards": [
      "5d",
      "5c",
      "9s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on low paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-d079",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "6d"
    ],
    "boardCards": [
      "3s",
      "3d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired.",
    "rule": "Underpairs = check."
  },
  {
    "id": "drill-d080",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "6h",
      "6d"
    ],
    "boardCards": [
      "4h",
      "4d",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired.",
    "rule": "Underpairs = check."
  },
  {
    "id": "drill-d081",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "7h",
      "7d"
    ],
    "boardCards": [
      "5d",
      "5c",
      "9s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired.",
    "rule": "Underpairs = check."
  },
  {
    "id": "drill-d082",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8h",
      "8d"
    ],
    "boardCards": [
      "6s",
      "6h",
      "Tc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired.",
    "rule": "Underpairs = check."
  },
  {
    "id": "drill-d083",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "9d"
    ],
    "boardCards": [
      "7d",
      "7c",
      "Jh"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired.",
    "rule": "Underpairs = check."
  },
  {
    "id": "drill-d084",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "8s",
      "8d",
      "Qc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on paired.",
    "rule": "Underpairs = check."
  },
  {
    "id": "drill-d085",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "3s",
      "3d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK on paired — check.",
    "rule": "AK on paired = check."
  },
  {
    "id": "drill-d086",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Qd"
    ],
    "boardCards": [
      "4h",
      "4d",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AQ on paired — check.",
    "rule": "AQ on paired = check."
  },
  {
    "id": "drill-d087",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Qd"
    ],
    "boardCards": [
      "5d",
      "5c",
      "9s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KQ on paired — check.",
    "rule": "KQ on paired = check."
  },
  {
    "id": "drill-d088",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Jd"
    ],
    "boardCards": [
      "6s",
      "6h",
      "Tc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AJ on paired — check.",
    "rule": "AJ on paired = check."
  },
  {
    "id": "drill-d089",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Td"
    ],
    "boardCards": [
      "7d",
      "7c",
      "Jh"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KT on paired — check.",
    "rule": "KT on paired = check."
  },
  {
    "id": "drill-d090",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "Kd"
    ],
    "boardCards": [
      "8s",
      "8d",
      "Qc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK on paired — check.",
    "rule": "AK on paired = check."
  },
  {
    "id": "drill-d091",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Jd"
    ],
    "boardCards": [
      "3s",
      "3d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "QJ on paired — air.",
    "rule": "Broadway on paired = check."
  },
  {
    "id": "drill-d092",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Td"
    ],
    "boardCards": [
      "4h",
      "4d",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KT on paired — air.",
    "rule": "Broadway on paired = check."
  },
  {
    "id": "drill-d093",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Td"
    ],
    "boardCards": [
      "5d",
      "5c",
      "9s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "JT on paired — air.",
    "rule": "Broadway on paired = check."
  },
  {
    "id": "drill-d094",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "9d"
    ],
    "boardCards": [
      "6s",
      "6h",
      "Tc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Q9 on paired — air.",
    "rule": "Q9 on paired = check."
  },
  {
    "id": "drill-d095",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ah",
      "9d"
    ],
    "boardCards": [
      "7d",
      "7c",
      "Jh"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "A9 on paired — check.",
    "rule": "A9 on paired = check."
  },
  {
    "id": "drill-d096",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Jd"
    ],
    "boardCards": [
      "8s",
      "8d",
      "Qc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "KJ on paired — check.",
    "rule": "KJ on paired = check."
  },
  {
    "id": "drill-d097",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "9s"
    ],
    "boardCards": [
      "3s",
      "3d",
      "7c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Suited connector on paired — air.",
    "rule": "Suited connectors on paired = check."
  },
  {
    "id": "drill-d098",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "8h"
    ],
    "boardCards": [
      "4h",
      "4d",
      "8c"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Pair + pair — borderline check.",
    "rule": "Middle pair on paired = check."
  },
  {
    "id": "drill-d099",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "9h"
    ],
    "boardCards": [
      "5d",
      "5c",
      "9s"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Pair on paired — check.",
    "rule": "Pair on paired = check."
  },
  {
    "id": "drill-d100",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jh",
      "Ts"
    ],
    "boardCards": [
      "6s",
      "6h",
      "Tc"
    ],
    "situationPrompt": "BB checks to you on a paired board. Choose your default action.",
    "correctAction": "check",
    "explanation": "Pair on paired — check.",
    "rule": "Pair on paired = check."
  },
  {
    "id": "drill-x001",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Jd",
      "Js"
    ],
    "boardCards": [
      "9h",
      "8c",
      "7d"
    ],
    "situationPrompt": "BB checks to you. Choose your default action.",
    "correctAction": "check",
    "explanation": "JJ overpair on low connected — check.",
    "rule": "Overpairs on low = check."
  },
  {
    "id": "drill-x002",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Kh",
      "Kd"
    ],
    "boardCards": [
      "As",
      "8d",
      "4c"
    ],
    "situationPrompt": "BB checks to you. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "KK on Axx dry — still strong.",
    "rule": "KK on Axx = bet/call."
  },
  {
    "id": "drill-x003",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ts",
      "8s"
    ],
    "boardCards": [
      "Kd",
      "Jc",
      "9h"
    ],
    "situationPrompt": "BB checks to you. Choose your default action.",
    "correctAction": "check",
    "explanation": "OESD (J-T-9-8, need Q or 7) on dynamic — check.",
    "rule": "OESD = check."
  },
  {
    "id": "drill-x004",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "As",
      "Kd"
    ],
    "boardCards": [
      "7s",
      "7d",
      "3c"
    ],
    "situationPrompt": "BB checks to you. Choose your default action.",
    "correctAction": "check",
    "explanation": "AK on paired — check.",
    "rule": "AK on paired = check."
  },
  {
    "id": "drill-x005",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qh",
      "Ah"
    ],
    "boardCards": [
      "Qd",
      "8c",
      "3s"
    ],
    "situationPrompt": "BB checks to you. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "AQ on Qxx — strong TP.",
    "rule": "Strong TP = bet/call."
  },
  {
    "id": "drill-x006",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "9h",
      "6h"
    ],
    "boardCards": [
      "8d",
      "7c",
      "5s"
    ],
    "situationPrompt": "BB checks to you. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Flopped straight.",
    "rule": "Straights = bet/call."
  },
  {
    "id": "drill-x007",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Ks",
      "Ts"
    ],
    "boardCards": [
      "As",
      "9s",
      "4d"
    ],
    "situationPrompt": "BB checks to you. Choose your default action.",
    "correctAction": "bet-fold",
    "explanation": "Bare NFD on Axx — bet/fold.",
    "rule": "Bare NFD = bet/fold."
  },
  {
    "id": "drill-x008",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "8s",
      "8d"
    ],
    "boardCards": [
      "Kh",
      "Jd",
      "7c"
    ],
    "situationPrompt": "BB checks to you. Choose your default action.",
    "correctAction": "check",
    "explanation": "Underpair on dynamic — check.",
    "rule": "Underpairs = check."
  },
  {
    "id": "drill-x009",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 40,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Th",
      "Td"
    ],
    "boardCards": [
      "6h",
      "6d",
      "9c"
    ],
    "situationPrompt": "BB checks to you. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Overpair on paired.",
    "rule": "Overpairs = bet/call."
  },
  {
    "id": "drill-x010",
    "heroPos": "BTN",
    "villainPos": "BB",
    "stackBb": 35,
    "potType": "Single-raised pot",
    "street": "Flop",
    "heroCards": [
      "Qs",
      "Qd"
    ],
    "boardCards": [
      "Qh",
      "Tc",
      "6s"
    ],
    "situationPrompt": "BB checks to you. Choose your default action.",
    "correctAction": "bet-call",
    "explanation": "Top set on dynamic.",
    "rule": "Sets = bet/call."
  }
];

/**
 * Get drills count
 */
export const DRILLS_COUNT = 500;

/**
 * Get drills by board type
 */
export function getDrillsByBoardType(type: 'A' | 'B' | 'C' | 'D'): PostflopDrill[] {
  const prefix = `drill-${type.toLowerCase()}`;
  return POSTFLOP_DRILLS_500.filter(d => d.id.startsWith(prefix));
}
