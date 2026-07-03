import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";
import FluentTrap from "../chapters/02-fluent-trap/FluentTrap";
import { narrations as fluentTrapNarrations } from "../chapters/02-fluent-trap/narrations";
import JudgmentLine from "../chapters/03-judgment-line/JudgmentLine";
import { narrations as judgmentLineNarrations } from "../chapters/03-judgment-line/narrations";
import GymOrAnswer from "../chapters/04-gym-or-answer/GymOrAnswer";
import { narrations as gymOrAnswerNarrations } from "../chapters/04-gym-or-answer/narrations";
import Protocol from "../chapters/05-protocol/Protocol";
import { narrations as protocolNarrations } from "../chapters/05-protocol/narrations";
import WhatRemains from "../chapters/06-what-remains/WhatRemains";
import { narrations as whatRemainsNarrations } from "../chapters/06-what-remains/narrations";

/**
 * Order = order of presentation.
 *
 * Each chapter MUST provide a `narrations: Narration[]` array. Its length
 * is the chapter's step count — there is no `totalSteps` to maintain
 * separately. This guarantees the audio synthesis pipeline, the runtime
 * stepper, and the chapter `.tsx` switch on `step` cannot drift apart.
 *
 * Visual styling (color, fonts) comes entirely from the active theme —
 * chapters never hard-code palette / font names. See THEMES.md.
 */
export const CHAPTERS: ChapterDef[] = [
  {
    id: "coldopen",
    title: "方向盘离手",
    narrations: coldopenNarrations,
    Component: Coldopen,
  },
  {
    id: "fluent-trap",
    title: "流畅答案的陷阱",
    narrations: fluentTrapNarrations,
    Component: FluentTrap,
  },
  {
    id: "judgment-line",
    title: "任务和判断的分界线",
    narrations: judgmentLineNarrations,
    Component: JudgmentLine,
  },
  {
    id: "gym-or-answer",
    title: "答案机器，还是训练器",
    narrations: gymOrAnswerNarrations,
    Component: GymOrAnswer,
  },
  {
    id: "protocol",
    title: "30 秒认知协议",
    narrations: protocolNarrations,
    Component: Protocol,
  },
  {
    id: "what-remains",
    title: "你保留的东西",
    narrations: whatRemainsNarrations,
    Component: WhatRemains,
  },
];
