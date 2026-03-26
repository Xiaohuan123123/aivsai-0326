/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const riskAssessment = {
  score: 42,
  level: 'medium',
  skills: [
    { name: '数据分析', risk: 85, type: 'vulnerable' },
    { name: '周报撰写', risk: 78, type: 'vulnerable' },
    { name: '信息检索', risk: 65, type: 'vulnerable' },
    { name: '跨部门协调', risk: 15, type: 'safe', tag: '人际复杂' },
    { name: '战略决策', risk: 10, type: 'safe', tag: '伦理模糊' },
  ]
};

export const courses = [
  {
    id: 1,
    title: '给产品经理的3个保命Prompt',
    description: '掌握核心指令，让AI成为你的高效助理。',
    progress: 60,
    duration: '5分钟',
    type: 'recommended'
  },
  {
    id: 2,
    title: '与AI共生的心智模式',
    description: '从对抗到协作，重塑你的职业安全感。',
    progress: 20,
    duration: '15分钟',
    type: 'recommended'
  },
  {
    id: 3,
    title: '如何开好复盘会',
    description: 'AI做不到的部分：深度决策与人际协调。',
    progress: 0,
    duration: '10分钟',
    type: 'human-advantage'
  }
];

export const scenarios = [
  {
    id: 1,
    title: "客户说'AI比你便宜'",
    description: "当客户质疑你的价值时，如何优雅地反击？",
    aiMessages: [
      { id: 1, text: "王经理，我看了你们的报价单。说实话，现在市面上很多AI工具也能做同样的分析，而且价格只有你们的十分之一。为什么我还要选你们？", sender: 'ai' }
    ]
  },
  {
    id: 2,
    title: "领导要求'用AI替代你一半的工作'",
    description: "如何向领导展示AI无法替代的核心环节？",
    aiMessages: [
      { id: 1, text: "小李，公司最近在推数字化转型，我希望你下个季度的产出能翻倍，或者把一半的基础工作交给AI。你觉得哪些部分是AI绝对做不了的？", sender: 'ai' }
    ]
  }
];

export const defaultMoments = [
  {
    id: 1,
    date: '周二 14:30',
    description: '拒绝了AI的会议安排，选择了面对面沟通，成功化解了团队误会。',
    tag: '共情',
    timestamp: Date.now() - 86400000
  },
  {
    id: 2,
    date: '周三 10:00',
    description: '在AI给出的三个方案之外，提出了一个更具品牌温度的创意。',
    tag: '创造力',
    timestamp: Date.now() - 43200000
  }
];
