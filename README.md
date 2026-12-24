<div align="center">

# AI Website Cloner Template

### 一条命令克隆任意网站

把目标网址交给你的 AI 编码代理，看它把整个网站重建成一个干净的 Next.js 应用。

**最佳效果使用 [Claude Code](https://docs.anthropic.com/en/docs/claude-code) + Opus 5.5。同样支持 Codex、Cursor、OpenCode。**

[![Use this template](https://img.shields.io/badge/Use_this_template-Create_your_copy-2ea44f?style=for-the-badge&logo=github&logoColor=white)](https://github.com/JCodesMore/ai-website-cloner-template/generate) [![Discord](https://img.shields.io/badge/Join_the_community-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/hrTSX5yTpB)

[快速开始](#quick-start) · [观看演示](#demo) · [支持的平台](#supported-platforms)

<a href="https://github.com/JCodesMore/ai-website-cloner-template/blob/master/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a> <a href="https://github.com/JCodesMore/ai-website-cloner-template"><img src="https://img.shields.io/github/stars/JCodesMore/ai-website-cloner-template?style=flat" alt="Stars" /></a> <img src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/JCodesMore/ai-website-cloner-template/badges/token-badge.json" alt="tokens" />

  <a href="https://trendshift.io/repositories/24302?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-24302" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/24302" alt="JCodesMore%2Fai-website-cloner-template | Trendshift" width="250" height="55" /></a> <a href="https://www.star-history.com/jcodesmore/ai-website-cloner-template/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/badge?repo=JCodesMore/ai-website-cloner-template&amp;theme=dark" /><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=JCodesMore/ai-website-cloner-template" /><img alt="Star History Global Rank" src="https://api.star-history.com/badge?repo=JCodesMore/ai-website-cloner-template" width="216" height="55" /></picture></a>

</div>

---

> 本文同步自上游 [AI Website Cloner Template](https://github.com/JCodesMore/ai-website-cloner-template) 的官方 README（v0.6.2）。本仓库同时提供简体中文社区落地页，站点文案与模板资产随上游更新。

<a id="demo"></a>

## 演示

[![观看演示](https://raw.githubusercontent.com/JCodesMore/ai-website-cloner-template/master/docs/design-references/comparison.png)](https://youtu.be/O669pVZ_qr0)

> 点击上方图片，在 YouTube 上观看完整演示。

<a id="quick-start"></a>

## 快速开始

### 1. 搭建项目

**推荐方式：直接让你的代理完成。** 把下面这段粘贴到 Codex、Claude Code 或你常用的编码代理中：

```text
Set up https://github.com/JCodesMore/ai-website-cloner-template
as a standalone project in a new folder on my computer.
Ask me where to put it. Clone the repository, remove its origin remote,
install dependencies, and run npm run check. Leave it ready for me
to clone a website.
```

**或者自己创建 GitHub 仓库：**

[![Use this template](https://img.shields.io/badge/Use_this_template-Create_your_copy-2ea44f?style=for-the-badge&logo=github&logoColor=white)](https://github.com/JCodesMore/ai-website-cloner-template/generate)

给它起个名字，点击 **Create repository（创建仓库）**。然后把新仓库的链接交给你的代理，让它克隆到本地、安装依赖并运行 `npm run check`。

### 2. 克隆网站

在启用了浏览器访问能力的代理中打开项目。在 Claude Code 或 Cursor 中运行：

```text
/clone-website https://example.com
```

把网址替换成你想重建的网站。构建完成后，可以继续让代理按需调整。

<a id="supported-platforms"></a>

## 支持的平台

| 代理 | 状态 |
| --- | --- |
| [Claude Code](https://docs.anthropic.com/en/docs/claude-code) | **推荐** —— Opus 5.5 |
| [Codex CLI](https://github.com/openai/codex) | 支持 |
| [OpenCode](https://opencode.ai/) | 支持 |
| [Cursor](https://cursor.com/) | 支持 |

## 前置要求

- [Node.js](https://nodejs.org/) 24+
- 一个 AI 编码代理（见 [支持的平台](#supported-platforms)）

## 技术栈

- **Next.js 16** —— App Router，React 19，TypeScript strict 严格模式
- **shadcn/ui** —— Base UI 原语 + Tailwind CSS v4
- **Tailwind CSS v4** —— oklch 设计令牌
- **Lucide React** —— 默认图标（克隆过程中会被提取出的 SVG 替换）

## 工作原理

`/clone-website` 技能遵循四个步骤：

1. **映射（Map）** —— 把源网址映射到本地路由，并保留已有工作成果。
2. **观察（Observe）** —— 检查桌面与移动端页面，提取真实资源与字体，并覆盖不同状态；把每一次观察都视为一条「规则」的样本，通过改变视口宽高、输入与状态找出驱动变化的真正原因，使用源站实际加载的文件而非同名替代品。
3. **构建（Build）** —— 先建立页面级行为与共享组件（每个组件覆盖全部观察到的状态），再实现内容完整的区块与可工作的交互；独立页面或区块可并行分派，同时保留真实的外链目标。
4. **比对（Compare）** —— 在相同视口、滚动位置与状态下打开源站与本地页面，先修最明显的几何、缺失层级、排版与资源裁切差异，再打磨间距与动效；用真实输入走一遍完整交互流程，最后运行生产构建检查。

Framer 页面与动效站点有专门的检查参考，覆盖响应式变体、媒体、吸顶场景以及滚动/时间驱动的动画。资源提取优先采用直接 HTTP 或资源工具，外观与行为以浏览器比对为准。交付内容包括路由映射、运行说明、对比截图以及仍存在的差异。

## 使用场景

- **平台迁移** —— 把你拥有的站点从 WordPress/Webflow/Squarespace 重建成现代的 Next.js 代码库
- **丢失源码** —— 你的站点在线但仓库没了、开发者离职了，或技术栈老旧。用现代格式把代码找回来
- **学习** —— 通过真实的代码剖析生产站点如何实现特定布局、动画和响应式行为

## 不适用于

- **钓鱼或冒充** —— 本项目不得用于欺骗目的、冒充或任何违法活动。
- **把他人的设计据为己有** —— 商标、品牌素材和原创文案归其所有者所有。
- **违反服务条款** —— 有些站点明确禁止抓取或复制。请先确认。

## 项目结构

```
src/
  app/              # Next.js 路由
  components/       # React 组件
    ui/             # shadcn/ui 原语
    sites/<site>/   # 源站专属组件与提取出的 SVG
  lib/utils.ts      # cn() 工具函数
  types/            # TypeScript 接口
  hooks/            # 自定义 React hooks
public/
  sites/<site>/     # 源站专属图片、字体、视频与其他资源
docs/
  research/<site>/  # 页面简报、资源映射与检查证据
  design-references/ # 截图
.agents/skills/
  clone-website/    # canonical 技能与按需检查参考
.claude/commands/
  clone-website.md  # 精简的 Claude Code 桥接
AGENTS.md           # 代理指令（单一事实来源）
CLAUDE.md           # Claude Code 配置（导入 AGENTS.md）
```

## 命令

```bash
npm run dev       # 启动开发服务器
npm run build     # 生产构建
npm run lint      # ESLint 检查
npm run typecheck # TypeScript 检查
npm run check     # 运行 lint + typecheck + build
```

### 如果使用 docker

```bash
docker compose up app --build # 构建并运行应用
docker compose up dev --build # 在 3001 端口以开发模式运行应用
```

## 代理支持

项目只维护一份可移植的 Agent Skill：`.agents/skills/clone-website/`。Codex、Cursor 和 OpenCode 直接读取它。Claude Code 通过 `.claude/commands/clone-website.md` 这个轻量命令桥接转发调用与参数，不会向其他代理暴露重复的技能副本。

## Star 历史

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JCodesMore/ai-website-cloner-template/charts/star-history-dark.svg" />
  <img alt="Star History Chart" src="https://raw.githubusercontent.com/JCodesMore/ai-website-cloner-template/charts/star-history.svg" />
</picture>

## 许可证

MIT

<sub>中文落地页：[ai-website-cloner-template-cn](https://github.com/bbylw/ai-website-cloner-template-cn) · [English README](https://github.com/JCodesMore/ai-website-cloner-template#readme)</sub>
