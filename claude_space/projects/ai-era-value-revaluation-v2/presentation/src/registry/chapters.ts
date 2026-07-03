import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";
import SignalsAnthropic from "../chapters/02-signals-anthropic/SignalsAnthropic";
import { narrations as signalsAnthropicNarrations } from "../chapters/02-signals-anthropic/narrations";
import SignalsOpenaiAdobe from "../chapters/03-signals-openai-adobe/SignalsOpenaiAdobe";
import { narrations as signalsOpenaiAdobeNarrations } from "../chapters/03-signals-openai-adobe/narrations";
import SignalsTimFerriss from "../chapters/04-signals-tim-ferriss/SignalsTimFerriss";
import { narrations as signalsTimFerrissNarrations } from "../chapters/04-signals-tim-ferriss/narrations";
import GreatRepricing from "../chapters/05-great-repricing/GreatRepricing";
import { narrations as greatRepricingNarrations } from "../chapters/05-great-repricing/narrations";
import DelegationGap from "../chapters/06-delegation-gap/DelegationGap";
import { narrations as delegationGapNarrations } from "../chapters/06-delegation-gap/narrations";
import ThreeTippingPoints from "../chapters/07-three-tipping-points/ThreeTippingPoints";
import { narrations as threeTippingPointsNarrations } from "../chapters/07-three-tipping-points/narrations";
import WhatToDo from "../chapters/08-what-to-do/WhatToDo";
import { narrations as whatToDoNarrations } from "../chapters/08-what-to-do/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "coldopen",
    title: "同一天，四个信号",
    narrations: coldopenNarrations,
    Component: Coldopen,
  },
  {
    id: "signals-anthropic",
    title: "信号一：Anthropic经济学论文",
    narrations: signalsAnthropicNarrations,
    Component: SignalsAnthropic,
  },
  {
    id: "signals-openai-adobe",
    title: "信号二&三：OpenAI + Adobe",
    narrations: signalsOpenaiAdobeNarrations,
    Component: SignalsOpenaiAdobe,
  },
  {
    id: "signals-tim-ferriss",
    title: "信号四：Tim Ferriss自由落体",
    narrations: signalsTimFerrissNarrations,
    Component: SignalsTimFerriss,
  },
  {
    id: "great-repricing",
    title: "四条信号指向同一命题",
    narrations: greatRepricingNarrations,
    Component: GreatRepricing,
  },
  {
    id: "delegation-gap",
    title: "被忽略的第二层：委派缺口",
    narrations: delegationGapNarrations,
    Component: DelegationGap,
  },
  {
    id: "three-tipping-points",
    title: "三个层面的拐点",
    narrations: threeTippingPointsNarrations,
    Component: ThreeTippingPoints,
  },
  {
    id: "what-to-do",
    title: "今晚可以做的事 + 审慎结尾",
    narrations: whatToDoNarrations,
    Component: WhatToDo,
  },
];
