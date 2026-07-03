import type { ChapterDef } from "./types";

import ColdopenChapter from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";

import FiveEventsAChapter from "../chapters/02-five-events-a/FiveEventsA";
import { narrations as fiveEventsANarrations } from "../chapters/02-five-events-a/narrations";

import FiveEventsBChapter from "../chapters/03-five-events-b/FiveEventsB";
import { narrations as fiveEventsBNarrations } from "../chapters/03-five-events-b/narrations";

import FourLayersAChapter from "../chapters/04-four-layers-a/FourLayersA";
import { narrations as fourLayersANarrations } from "../chapters/04-four-layers-a/narrations";

import FourLayersBChapter from "../chapters/05-four-layers-b/FourLayersB";
import { narrations as fourLayersBNarrations } from "../chapters/05-four-layers-b/narrations";

import DistributionChapter from "../chapters/06-distribution/Distribution";
import { narrations as distributionNarrations } from "../chapters/06-distribution/narrations";

import SeaLevelChapter from "../chapters/07-sea-level/SeaLevel";
import { narrations as seaLevelNarrations } from "../chapters/07-sea-level/narrations";

import PracticeFieldChapter from "../chapters/08-practice-field/PracticeField";
import { narrations as practiceFieldNarrations } from "../chapters/08-practice-field/narrations";

import YourTurnChapter from "../chapters/09-your-turn/YourTurn";
import { narrations as yourTurnNarrations } from "../chapters/09-your-turn/narrations";

import AuditChapter from "../chapters/10-audit/Audit";
import { narrations as auditNarrations } from "../chapters/10-audit/narrations";

export const CHAPTERS: ChapterDef[] = [
  { id: "coldopen", title: "你的数据正在过期", narrations: coldopenNarrations, Component: ColdopenChapter },
  { id: "five-events-a", title: "同一周五件事（上）", narrations: fiveEventsANarrations, Component: FiveEventsAChapter },
  { id: "five-events-b", title: "同一周五件事（下）", narrations: fiveEventsBNarrations, Component: FiveEventsBChapter },
  { id: "four-layers-a", title: "拐点到了吗（上）", narrations: fourLayersANarrations, Component: FourLayersAChapter },
  { id: "four-layers-b", title: "拐点到了吗（下）", narrations: fourLayersBNarrations, Component: FourLayersBChapter },
  { id: "distribution", title: "分配层不在你手里", narrations: distributionNarrations, Component: DistributionChapter },
  { id: "sea-level", title: "海平面与不会沉的东西", narrations: seaLevelNarrations, Component: SeaLevelChapter },
  { id: "practice-field", title: "演练场正在消失", narrations: practiceFieldNarrations, Component: PracticeFieldChapter },
  { id: "your-turn", title: "三组矛盾数据", narrations: yourTurnNarrations, Component: YourTurnChapter },
  { id: "audit", title: "收入结构审计与芭蕾", narrations: auditNarrations, Component: AuditChapter },
];
