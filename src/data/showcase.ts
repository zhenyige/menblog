export interface ShowcaseItem {
	name: string;
	href?: string;
	stack: string;
	badge?: string;
	desc: string;
}

export const showcase: ShowcaseItem[] = [
	{
		name: "布料方数估算",
		stack: "Web 工具 · 前端",
		badge: "在线",
		desc: "做布料生意常要估算一卷布占多少空间。按卷径、幅宽、卷数输入，立刻算出总体积，装柜配载心里有数，不用再翻表手算。",
	},
	{
		name: "单据批量生成",
		stack: "Excel · 自动化",
		desc: "把重复的开单流程做成模板加脚本：填好一张表，批量生成格式统一的送货单、箱唛和装箱单，历史记录只追加不覆盖。",
	},
	{
		name: "往来对账台账",
		stack: "Excel · 数据核对",
		desc: "发货、开票、回款三本账自动勾稽，重复单号和漏记金额自动标出，原本大半天的月末对账缩短到几分钟。",
	},
	{
		name: "提成核算面板",
		stack: "Web 工具 · 规则引擎",
		desc: "把账期分档、比例规则做成可配置的网页面板，导入流水就自动逐行核算并汇总导出，规则调整不用改代码。",
	},
	{
		name: "发货省钱心得",
		stack: "经验总结 · 物流",
		desc: "把日常发货的选型经验整理成一份可复用的思路：按重量、距离、时效给各家快递划出成本分水岭，新人照着选也能少花冤枉钱。",
	},
	{
		name: "县志白话全译",
		href: "https://blog.1g6.top/posts/lixian-intro/",
		stack: "整理 · 连载",
		badge: "已发布",
		desc: "把一部清代县志从头到尾译成白话，十卷全部完成，连载在本站。冷门但有意思，也算给家乡留一份人人读得懂的资料。",
	},
	{
		name: "方舟生存笔记",
		href: "https://blog.1g6.top/posts/ark-survival-mods/",
		stack: "游戏 · 攻略",
		desc: "业余做方舟生存游戏的攻略与 Mod 整理，录屏加解说，把踩过的坑和好用的技巧写成笔记，顺手剪成视频。",
	},
];
