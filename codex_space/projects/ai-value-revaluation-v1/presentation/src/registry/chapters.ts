import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";
import SkillGap from "../chapters/02-skill-gap/SkillGap";
import { narrations as skillGapNarrations } from "../chapters/02-skill-gap/narrations";
import Repricing from "../chapters/03-repricing/Repricing";
import { narrations as repricingNarrations } from "../chapters/03-repricing/narrations";
import ThreeStamps from "../chapters/04-three-stamps/ThreeStamps";
import { narrations as threeStampsNarrations } from "../chapters/04-three-stamps/narrations";
import Delegation from "../chapters/05-delegation/Delegation";
import { narrations as delegationNarrations } from "../chapters/05-delegation/narrations";
import Action from "../chapters/06-action/Action";
import { narrations as actionNarrations } from "../chapters/06-action/narrations";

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
    title: "同一天，三份材料",
    narrations: coldopenNarrations,
    Component: Coldopen,
  },
  {
    id: "skill-gap",
    title: "技术背景的溢价变薄",
    narrations: skillGapNarrations,
    Component: SkillGap,
  },
  {
    id: "repricing",
    title: "执行掉价，判断涨价",
    narrations: repricingNarrations,
    Component: Repricing,
  },
  {
    id: "three-stamps",
    title: "三方一起盖章",
    narrations: threeStampsNarrations,
    Component: ThreeStamps,
  },
  {
    id: "delegation",
    title: "判断力分两层",
    narrations: delegationNarrations,
    Component: Delegation,
  },
  {
    id: "action",
    title: "重新定价实验",
    narrations: actionNarrations,
    Component: Action,
  },
];
