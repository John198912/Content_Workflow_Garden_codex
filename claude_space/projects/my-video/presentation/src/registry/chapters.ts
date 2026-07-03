import type { ChapterDef } from "./types";

import ColdopenChapter from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";

import AltmanWordsChapter from "../chapters/02-altman-words/AltmanWords";
import { narrations as altmanWordsNarrations } from "../chapters/02-altman-words/narrations";

import AmodeiWalkbackChapter from "../chapters/03-amodei-walkback/AmodeiWalkback";
import { narrations as amodeiWalkbackNarrations } from "../chapters/03-amodei-walkback/narrations";

import LayoffRealityChapter from "../chapters/04-layoff-reality/LayoffReality";
import { narrations as layoffRealityNarrations } from "../chapters/04-layoff-reality/narrations";

import EvansTestsChapter from "../chapters/05-evans-tests/EvansTests";
import { narrations as evansTestsNarrations } from "../chapters/05-evans-tests/narrations";

import SystemChangeChapter from "../chapters/06-system-change/SystemChange";
import { narrations as systemChangeNarrations } from "../chapters/06-system-change/narrations";

import CostBombChapter from "../chapters/07-cost-bomb/CostBomb";
import { narrations as costBombNarrations } from "../chapters/07-cost-bomb/narrations";

import EnhancementLogicChapter from "../chapters/08-enhancement-logic/EnhancementLogic";
import { narrations as enhancementLogicNarrations } from "../chapters/08-enhancement-logic/narrations";

import RepricingChapter from "../chapters/09-repricing/Repricing";
import { narrations as repricingNarrations } from "../chapters/09-repricing/narrations";

import JobChangeChapter from "../chapters/10-job-change/JobChange";
import { narrations as jobChangeNarrations } from "../chapters/10-job-change/narrations";

import FourQuestionsChapter from "../chapters/11-four-questions/FourQuestions";
import { narrations as fourQuestionsNarrations } from "../chapters/11-four-questions/narrations";

import ClosingChapter from "../chapters/12-closing/Closing";
import { narrations as closingNarrations } from "../chapters/12-closing/narrations";

export const CHAPTERS: ChapterDef[] = [
  { id: "coldopen", title: '四天，决定了一场"改口"', narrations: coldopenNarrations, Component: ColdopenChapter },
  { id: "altman-words", title: "Altman 到底说了什么", narrations: altmanWordsNarrations, Component: AltmanWordsChapter },
  { id: "amodei-walkback", title: 'Amodei 的"末日预言"也开始往回收', narrations: amodeiWalkbackNarrations, Component: AmodeiWalkbackChapter },
  { id: "layoff-reality", title: '嘴上说"增强"，手上做"缩编"', narrations: layoffRealityNarrations, Component: LayoffRealityChapter },
  { id: "evans-tests", title: '连"测量"这件事都是伪命题', narrations: evansTestsNarrations, Component: EvansTestsChapter },
  { id: "system-change", title: "AI 改变的是系统，不是岗位", narrations: systemChangeNarrations, Component: SystemChangeChapter },
  { id: "cost-bomb", title: "被忽略的炸弹：AI 的账单正在爆", narrations: costBombNarrations, Component: CostBombChapter },
  { id: "enhancement-logic", title: '为什么"增强叙事"更安全', narrations: enhancementLogicNarrations, Component: EnhancementLogicChapter },
  { id: "repricing", title: "AI 在给人力重新定价", narrations: repricingNarrations, Component: RepricingChapter },
  { id: "job-change", title: '岗位名字还在，价值结构已经换了', narrations: jobChangeNarrations, Component: JobChangeChapter },
  { id: "four-questions", title: "四个问题", narrations: fourQuestionsNarrations, Component: FourQuestionsChapter },
  { id: "closing", title: "这一关，我们一起过", narrations: closingNarrations, Component: ClosingChapter },
];
