import type { ChapterDef } from "./types";
import ColdopenChapter from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";
import TimelineChapter from "../chapters/02-timeline/Timeline";
import { narrations as timelineNarrations } from "../chapters/02-timeline/narrations";
import AltmanChapter from "../chapters/03-altman/Altman";
import { narrations as altmanNarrations } from "../chapters/03-altman/narrations";
import AmodeiChapter from "../chapters/04-amodei/Amodei";
import { narrations as amodeiNarrations } from "../chapters/04-amodei/narrations";
import RhetoricVsRealityChapter from "../chapters/05-rhetoric-vs-reality/RhetoricVsReality";
import { narrations as rhetoricNarrations } from "../chapters/05-rhetoric-vs-reality/narrations";
import MeasurementFallacyChapter from "../chapters/06-measurement-fallacy/MeasurementFallacy";
import { narrations as measurementNarrations } from "../chapters/06-measurement-fallacy/narrations";
import AiCostsChapter from "../chapters/07-ai-costs/AiCosts";
import { narrations as aiCostsNarrations } from "../chapters/07-ai-costs/narrations";
import RepricingChapter from "../chapters/08-repricing/Repricing";
import { narrations as repricingNarrations } from "../chapters/08-repricing/narrations";
import ClosingChapter from "../chapters/09-closing/Closing";
import { narrations as closingNarrations } from "../chapters/09-closing/narrations";

export const CHAPTERS: ChapterDef[] = [
  { id: "coldopen", title: "巧合开场", narrations: coldopenNarrations, Component: ColdopenChapter },
  { id: "timeline", title: "四天时间线", narrations: timelineNarrations, Component: TimelineChapter },
  { id: "altman", title: "Altman 的改口", narrations: altmanNarrations, Component: AltmanChapter },
  { id: "amodei", title: "Amodei 的转向", narrations: amodeiNarrations, Component: AmodeiChapter },
  { id: "rhetoric-vs-reality", title: "嘴上增强手上缩编", narrations: rhetoricNarrations, Component: RhetoricVsRealityChapter },
  { id: "measurement-fallacy", title: "测量是伪命题", narrations: measurementNarrations, Component: MeasurementFallacyChapter },
  { id: "ai-costs", title: "AI 的账单", narrations: aiCostsNarrations, Component: AiCostsChapter },
  { id: "repricing", title: "重新定价与四个问题", narrations: repricingNarrations, Component: RepricingChapter },
  { id: "closing", title: "同路人", narrations: closingNarrations, Component: ClosingChapter },
];
