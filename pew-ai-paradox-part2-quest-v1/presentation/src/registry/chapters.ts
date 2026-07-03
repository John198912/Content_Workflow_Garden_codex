import type { ChapterDef } from "./types";
import HookChapter from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import SystemPushChapter from "../chapters/02-system-push/SystemPush";
import { narrations as systemPushNarrations } from "../chapters/02-system-push/narrations";
import WorkplaceFomoChapter from "../chapters/03-workplace-fomo/WorkplaceFomo";
import { narrations as workplaceFomoNarrations } from "../chapters/03-workplace-fomo/narrations";
import LockinConvenienceChapter from "../chapters/04-lockin-convenience/LockinConvenience";
import { narrations as lockinConvenienceNarrations } from "../chapters/04-lockin-convenience/narrations";
import PowerlessnessChapter from "../chapters/05-powerlessness/Powerlessness";
import { narrations as powerlessnessNarrations } from "../chapters/05-powerlessness/narrations";
import PsychologyChapter from "../chapters/06-psychology/Psychology";
import { narrations as psychologyNarrations } from "../chapters/06-psychology/narrations";
import StructuralRootsChapter from "../chapters/07-structural-roots/StructuralRoots";
import { narrations as structuralRootsNarrations } from "../chapters/07-structural-roots/narrations";
import ChinaParadoxChapter from "../chapters/08-china-paradox/ChinaParadox";
import { narrations as chinaParadoxNarrations } from "../chapters/08-china-paradox/narrations";
import ConclusionChapter from "../chapters/09-conclusion/Conclusion";
import { narrations as conclusionNarrations } from "../chapters/09-conclusion/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "hook",
    title: "你恨它但你停不下来",
    narrations: hookNarrations,
    Component: HookChapter,
  },
  {
    id: "system-push",
    title: "系统就是让你不得不用",
    narrations: systemPushNarrations,
    Component: SystemPushChapter,
  },
  {
    id: "workplace-fomo",
    title: "职场强制 + 别人都在用",
    narrations: workplaceFomoNarrations,
    Component: WorkplaceFomoChapter,
  },
  {
    id: "lockin-convenience",
    title: "你别无选择 + 用一下怎么了",
    narrations: lockinConvenienceNarrations,
    Component: LockinConvenienceChapter,
  },
  {
    id: "powerlessness",
    title: "反正挡不住",
    narrations: powerlessnessNarrations,
    Component: PowerlessnessChapter,
  },
  {
    id: "psychology",
    title: "三种心理机制",
    narrations: psychologyNarrations,
    Component: PsychologyChapter,
  },
  {
    id: "structural-roots",
    title: "五种结构根源",
    narrations: structuralRootsNarrations,
    Component: StructuralRootsChapter,
  },
  {
    id: "china-paradox",
    title: "中国式悖论",
    narrations: chinaParadoxNarrations,
    Component: ChinaParadoxChapter,
  },
  {
    id: "conclusion",
    title: "知道了然后呢",
    narrations: conclusionNarrations,
    Component: ConclusionChapter,
  },
];
