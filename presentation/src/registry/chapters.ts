import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import { narrations as ch01 } from "../chapters/01-coldopen/narrations";
import FiveRings from "../chapters/02-five-rings/FiveRings";
import { narrations as ch02 } from "../chapters/02-five-rings/narrations";
import Acceleration from "../chapters/03-acceleration/Acceleration";
import { narrations as ch03 } from "../chapters/03-acceleration/narrations";
import Admissions from "../chapters/04-admissions/Admissions";
import { narrations as ch04 } from "../chapters/04-admissions/narrations";
import Gatekeeper from "../chapters/05-gatekeeper/Gatekeeper";
import { narrations as ch05 } from "../chapters/05-gatekeeper/narrations";
import Ballet from "../chapters/06-ballet/Ballet";
import { narrations as ch06 } from "../chapters/06-ballet/narrations";
import Judgment from "../chapters/07-judgment/Judgment";
import { narrations as ch07 } from "../chapters/07-judgment/narrations";
import Operations from "../chapters/08-operations/Operations";
import { narrations as ch08 } from "../chapters/08-operations/narrations";

export const CHAPTERS: ChapterDef[] = [
  { id: "coldopen",     title: "五件事同一天",       narrations: ch01, Component: Coldopen },
  { id: "five-rings",   title: "五环模型",          narrations: ch02, Component: FiveRings },
  { id: "acceleration", title: "加速与两个细节",     narrations: ch03, Component: Acceleration },
  { id: "admissions",   title: "紧迫与谦逊",        narrations: ch04, Component: Admissions },
  { id: "gatekeeper",   title: "AI守门人与判断力",   narrations: ch05, Component: Gatekeeper },
  { id: "ballet",       title: "芭蕾舞者与关系性价值", narrations: ch06, Component: Ballet },
  { id: "judgment",     title: "判断力就是你的芭蕾",  narrations: ch07, Component: Judgment },
  { id: "operations",   title: "三个操作与收束",     narrations: ch08, Component: Operations },
];
