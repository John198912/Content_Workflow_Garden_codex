import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import { narrations as ch01 } from "../chapters/01-coldopen/narrations";
import Anthropic from "../chapters/02-anthropic/Anthropic";
import { narrations as ch02 } from "../chapters/02-anthropic/narrations";
import Openai from "../chapters/03-openai/Openai";
import { narrations as ch03 } from "../chapters/03-openai/narrations";
import Adobe from "../chapters/04-adobe/Adobe";
import { narrations as ch04 } from "../chapters/04-adobe/narrations";
import Ferriss from "../chapters/05-ferriss/Ferriss";
import { narrations as ch05 } from "../chapters/05-ferriss/narrations";
import Repricing from "../chapters/06-repricing/Repricing";
import { narrations as ch06 } from "../chapters/06-repricing/narrations";
import Delegation from "../chapters/07-delegation/Delegation";
import { narrations as ch07 } from "../chapters/07-delegation/narrations";
import Inflection from "../chapters/08-inflection/Inflection";
import { narrations as ch08 } from "../chapters/08-inflection/narrations";
import Action from "../chapters/09-action/Action";
import { narrations as ch09 } from "../chapters/09-action/narrations";

export const CHAPTERS: ChapterDef[] = [
  { id: "coldopen",    title: "四件事同一天",         narrations: ch01, Component: Coldopen },
  { id: "anthropic",   title: "40万次数据的三层发现",   narrations: ch02, Component: Anthropic },
  { id: "openai",      title: "烧钱最多的人",         narrations: ch03, Component: Openai },
  { id: "adobe",       title: "16000人的调查",       narrations: ch04, Component: Adobe },
  { id: "ferriss",     title: "自由落体的书",         narrations: ch05, Component: Ferriss },
  { id: "repricing",   title: "AI在重新定价",        narrations: ch06, Component: Repricing },
  { id: "delegation",  title: "委派缺口",           narrations: ch07, Component: Delegation },
  { id: "inflection",  title: "三个层面的拐点",       narrations: ch08, Component: Inflection },
  { id: "action",      title: "今晚可以做的事",       narrations: ch09, Component: Action },
];
