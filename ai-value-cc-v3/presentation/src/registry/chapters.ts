import type { ChapterDef } from "./types";
import SignalRoom from "../chapters/01-signal-room/SignalRoom";
import SignalRoomPortrait from "../chapters/01-signal-room/SignalRoomPortrait";
import { narrations as ch01 } from "../chapters/01-signal-room/narrations";
import AnthropicLab from "../chapters/02-anthropic-lab/AnthropicLab";
import AnthropicLabPortrait from "../chapters/02-anthropic-lab/AnthropicLabPortrait";
import { narrations as ch02 } from "../chapters/02-anthropic-lab/narrations";
import MoneyTracker from "../chapters/03-money-tracker/MoneyTracker";
import MoneyTrackerPortrait from "../chapters/03-money-tracker/MoneyTrackerPortrait";
import { narrations as ch03 } from "../chapters/03-money-tracker/narrations";
import CreatorRadar from "../chapters/04-creator-radar/CreatorRadar";
import CreatorRadarPortrait from "../chapters/04-creator-radar/CreatorRadarPortrait";
import { narrations as ch04 } from "../chapters/04-creator-radar/narrations";
import BookCrash from "../chapters/05-book-crash/BookCrash";
import BookCrashPortrait from "../chapters/05-book-crash/BookCrashPortrait";
import { narrations as ch05 } from "../chapters/05-book-crash/narrations";
import PricingEngine from "../chapters/06-pricing-engine/PricingEngine";
import PricingEnginePortrait from "../chapters/06-pricing-engine/PricingEnginePortrait";
import { narrations as ch06 } from "../chapters/06-pricing-engine/narrations";
import DelegationGap from "../chapters/07-delegation-gap/DelegationGap";
import DelegationGapPortrait from "../chapters/07-delegation-gap/DelegationGapPortrait";
import { narrations as ch07 } from "../chapters/07-delegation-gap/narrations";
import ActionProtocol from "../chapters/08-action-protocol/ActionProtocol";
import ActionProtocolPortrait from "../chapters/08-action-protocol/ActionProtocolPortrait";
import { narrations as ch08 } from "../chapters/08-action-protocol/narrations";

export const CHAPTERS: ChapterDef[] = [
  { id: "signal-room",     title: "信号室",           narrations: ch01, Component: SignalRoom, PortraitComponent: SignalRoomPortrait },
  { id: "anthropic-lab",   title: "40万次解码实验室",  narrations: ch02, Component: AnthropicLab, PortraitComponent: AnthropicLabPortrait },
  { id: "money-tracker",   title: "金钱追踪器",       narrations: ch03, Component: MoneyTracker, PortraitComponent: MoneyTrackerPortrait },
  { id: "creator-radar",   title: "创作者雷达",       narrations: ch04, Component: CreatorRadar, PortraitComponent: CreatorRadarPortrait },
  { id: "book-crash",      title: "书籍崩盘记录",     narrations: ch05, Component: BookCrash, PortraitComponent: BookCrashPortrait },
  { id: "pricing-engine",  title: "定价引擎",         narrations: ch06, Component: PricingEngine, PortraitComponent: PricingEnginePortrait },
  { id: "delegation-gap",  title: "委派缺口诊断",     narrations: ch07, Component: DelegationGap, PortraitComponent: DelegationGapPortrait },
  { id: "action-protocol", title: "行动协议",         narrations: ch08, Component: ActionProtocol, PortraitComponent: ActionProtocolPortrait },
];
