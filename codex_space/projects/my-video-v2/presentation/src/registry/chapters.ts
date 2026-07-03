import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";
import TwoKnowledges from "../chapters/02-two-knowledges/TwoKnowledges";
import { narrations as twoKnowledgesNarrations } from "../chapters/02-two-knowledges/narrations";
import CareerCheck from "../chapters/03-career-check/CareerCheck";
import { narrations as careerCheckNarrations } from "../chapters/03-career-check/narrations";
import ThinkingFormat from "../chapters/04-thinking-format/ThinkingFormat";
import { narrations as thinkingFormatNarrations } from "../chapters/04-thinking-format/narrations";
import PersonalStory from "../chapters/05-personal-story/PersonalStory";
import { narrations as personalStoryNarrations } from "../chapters/05-personal-story/narrations";
import Correctability from "../chapters/06-correctability/Correctability";
import { narrations as correctabilityNarrations } from "../chapters/06-correctability/narrations";
import Closing from "../chapters/07-closing/Closing";
import { narrations as closingNarrations } from "../chapters/07-closing/narrations";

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
    title: "当 AI 领导者集体改口",
    narrations: coldopenNarrations,
    Component: Coldopen,
  },
  {
    id: "two-knowledges",
    title: "Altman 的改口",
    narrations: twoKnowledgesNarrations,
    Component: TwoKnowledges,
  },
  {
    id: "career-check",
    title: "Amodei 回收末日预言",
    narrations: careerCheckNarrations,
    Component: CareerCheck,
  },
  {
    id: "thinking-format",
    title: "嘴上增强，手上缩编",
    narrations: thinkingFormatNarrations,
    Component: ThinkingFormat,
  },
  {
    id: "personal-story",
    title: "测量替代是伪命题",
    narrations: personalStoryNarrations,
    Component: PersonalStory,
  },
  {
    id: "correctability",
    title: "AI 的账单正在爆",
    narrations: correctabilityNarrations,
    Component: Correctability,
  },
  {
    id: "closing",
    title: "重新定价你自己",
    narrations: closingNarrations,
    Component: Closing,
  },
];
