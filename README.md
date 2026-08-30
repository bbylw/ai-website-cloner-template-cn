<div align="center">

# AI Website Cloner Template

### 一条命令克隆任意网站

把目标网址交给你的 AI 编码代理，看它把整个网站重建成一个干净的 Next.js 应用。

**最佳效果使用 [Claude Code](https://docs.anthropic.com/en/docs/claude-code) + Opus 5。同样支持 Codex、Cursor、Gemini 等。**

[![Use this template](https://img.shields.io/badge/Use_this_template-Create_your_copy-2ea44f?style=for-the-badge&logo=github&logoColor=white)](https://github.com/JCodesMore/ai-website-cloner-template/generate) [![Discord](https://img.shields.io/badge/Join_the_community-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/hrTSX5yTpB)

[快速开始](#quick-start) · [观看演示](#demo) · [支持的平台](#supported-platforms)

<a href="https://github.com/JCodesMore/ai-website-cloner-template/blob/master/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a> <a href="https://github.com/JCodesMore/ai-website-cloner-template"><img src="https://img.shields.io/github/stars/JCodesMore/ai-website-cloner-template?style=flat" alt="Stars" /></a> <img src="https://img.shields.io/endpoint?url=https://gittokens.rsamf.com/badge/JCodesMore/ai-website-cloner-template" alt="tokens" />

  <a href="https://trendshift.io/repositories/24302?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-24302" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/24302" alt="JCodesMore%2Fai-website-cloner-template | Trendshift" width="250" height="55" /></a> <a href="https://www.star-history.com/jcodesmore/ai-website-cloner-template/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/badge?repo=JCodesMore/ai-website-cloner-template&amp;theme=dark" /><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=JCodesMore/ai-website-cloner-template" /><img alt="Star History Global Rank" src="https://api.star-history.com/badge?repo=JCodesMore/ai-website-cloner-template" width="216" height="55" /></picture></a>

<br />
<sub><strong>赞助商</strong></sub>
<br /><br />
<a href="https://www.rapidproxy.io/?ref=JCM"><img src="https://raw.githubusercontent.com/JCodesMore/ai-website-cloner-template/master/docs/assets/sponsors/rapidproxy-banner.png" alt="RapidProxy residential proxy service" width="680" /></a>
<br />
<sub>用 9000 万+ 住宅 IP、500MB 免费流量以及不过期带宽，为你的抓取和自动化提供动力。<a href="https://www.rapidproxy.io/?ref=JCM">了解 RapidProxy →</a></sub>
<br /><br />
<a href="https://www.atlascloud.ai/?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=ai-website-cloner-template">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JCodesMore/ai-website-cloner-template/master/docs/assets/sponsors/atlas-cloud-logo-white.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/JCodesMore/ai-website-cloner-template/master/docs/assets/sponsors/atlas-cloud-logo.svg" />
    <img src="https://raw.githubusercontent.com/JCodesMore/ai-website-cloner-template/master/docs/assets/sponsors/atlas-cloud-logo.svg" alt="Atlas Cloud" width="240" />
  </picture>
</a>
<br />
<sub>通过一个 API 生成 AI 图像、视频、音频和 3D 素材。<a href="https://www.atlascloud.ai/?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=ai-website-cloner-template">了解 Atlas Cloud →</a></sub>

</div>

---

<a id="demo"></a>

## 演示

[![观看演示](https://raw.githubusercontent.com/JCodesMore/ai-website-cloner-template/master/docs/design-references/comparison.png)](https://youtu.be/O669pVZ_qr0)

> 点击上方图片，在 YouTube 上观看完整演示。

<a id="quick-start"></a>

## 快速开始

> **重要：** 请先通过 GitHub 的 **Use this template（使用此模板）** 按钮创建你自己的副本。不要直接克隆本模板仓库来做你的网站项目，也不要把生成的网站通过 Pull Request 提交到这里。

1. **基于本模板创建你自己的仓库**

   在本项目的 GitHub 页面，点击 **Use this template（使用此模板）**，然后点击 **Create a new repository（创建新仓库）**。

   给你的新仓库起一个名字，选择公开或私有，然后点击 **Create repository（创建仓库）**。如果 GitHub 出现 **Include all branches（包含所有分支）** 选项，可以保持关闭。

   这样你就拥有了一个独立的工作项目，你的网站改动会保留在你自己的账号里，而不会回流到主模板。

2. **在电脑上打开你的新仓库**

   GitHub 创建副本后，打开那个新仓库。点击 **Code（代码）**，用你喜欢的编码工具打开或克隆新仓库。

   如果你使用终端，命令大致如下：

   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-NEW-REPOSITORY.git
   cd YOUR-NEW-REPOSITORY
   ```

3. **安装依赖**
   ```bash
   npm install
   ```
4. **启动你的 AI 代理** —— 推荐使用 Claude Code：
   ```bash
   claude --chrome
   ```
5. **运行技能**：
   ```
   /clone-website <目标网址1> [<目标网址2> ...]
   ```
6. **自定义**（可选）—— 基础克隆构建完成后，按需修改

> 大多数受支持的客户端会直接暴露 `/clone-website`。如果你的客户端是通过自然语言请求来触发技能，请输入 `Clone <目标网址> using the clone-website workflow`。项目说明位于 `AGENTS.md`。

<a id="supported-platforms"></a>

## 支持的平台

| 代理                                                          | 状态                       |
| ------------------------------------------------------------- | -------------------------- |
| [Claude Code](https://docs.anthropic.com/en/docs/claude-code) | **推荐** —— Opus 5         |
| [Codex CLI](https://github.com/openai/codex)                  | 支持                       |
| [OpenCode](https://opencode.ai/)                              | 支持                       |
| [GitHub Copilot](https://github.com/features/copilot)         | 支持                       |
| [Kiro](https://kiro.dev/)                                    | 支持                       |
| [Cursor](https://cursor.com/)                                 | 支持                       |
| [Windsurf](https://codeium.com/windsurf)                      | 支持                       |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli)     | 支持                       |
| [Cline](https://github.com/cline/cline)                       | 支持                       |
| [Roo Code](https://github.com/RooCodeInc/Roo-Code)            | 支持                       |
| [Continue](https://continue.dev/)                             | 支持                       |
| [Amazon Q](https://aws.amazon.com/q/developer/)               | 支持                       |
| [Augment Code](https://www.augmentcode.com/)                  | 支持                       |

## 前置要求

- [Node.js](https://nodejs.org/) 24+
- 一个 AI 编码代理（见 [支持的平台](#supported-platforms)）

## 技术栈

- **Next.js 16** —— App Router，React 19，TypeScript strict 严格模式
- **shadcn/ui** —— Radix 原语 + Tailwind CSS v4
- **Tailwind CSS v4** —— oklch 设计令牌
- **Lucide React** —— 默认图标（克隆过程中会被提取出的 SVG 替换）

## 工作原理

`/clone-website` 技能运行一个多阶段流水线：

```mermaid
flowchart LR
    P1["1. 侦察"] --> P2["2. 基础搭建"]
    P2 --> P3["3. 组件规范"]
    P3 --> P4["4. 并行构建"]
    P4 --> P5["5. 组装与 QA"]
```

1. **侦察** —— 截图、提取设计令牌、交互扫描（滚动、点击、悬停、响应式）
2. **基础搭建** —— 更新字体、颜色、全局样式，下载所有资源
3. **组件规范** —— 写出详细的规范文件（`docs/research/components/`），包含精确的 computed CSS 值、状态、行为和内容
4. **并行构建** —— 在 git worktrees 中分派构建代理，每个区块/组件一个
5. **组装与 QA** —— 合并 worktrees，接入页面，对原站运行视觉差异比对

每个构建代理都会内联收到完整的组件规范 —— 精确的 `getComputedStyle()` 值、交互模型、多状态内容、响应式断点和资源路径。无需猜测。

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
    icons.tsx       # 提取出的 SVG 图标
  lib/utils.ts      # cn() 工具函数
  types/            # TypeScript 接口
  hooks/            # 自定义 React hooks
public/
  images/           # 从目标站点下载的图片
  videos/           # 从目标站点下载的视频
  seo/              # Favicon、OG 图
docs/
  research/         # 提取输出与组件规范
  design-references/ # 截图
scripts/
  sync-agent-rules.sh  # 重新生成代理指令文件
  sync-skills.mjs      # 为所有平台重新生成 /clone-website
.kiro/skills/          # 生成的 Kiro 工作区技能
.cline/skills/         # 生成的 Cline 工作区技能
.roo/skills/           # 生成的 Roo Code 工作区技能
.roo/commands/         # 生成的 Roo Code 斜杠命令
AGENTS.md           # 代理指令（单一事实来源）
CLAUDE.md           # Claude Code 配置（导入 AGENTS.md）
GEMINI.md           # Gemini CLI 配置（导入 AGENTS.md）
```

## 命令

```bash
npm run dev    # 启动开发服务器
npm run build  # 生产构建
npm run lint   # ESLint 检查
npm run typecheck # TypeScript 检查
npm run check  # 运行 lint + typecheck + build
```

### 如果使用 docker

```bash
docker compose up app --build # 构建并运行应用
docker compose up dev --build # 在 3001 端口以开发模式运行应用
```

## 更新以适配其他平台

两个“单一事实来源”文件驱动了所有平台的支持。修改源头文件，然后运行同步脚本：

| 内容                   | 事实来源                                | 同步命令                           |
| ---------------------- | --------------------------------------- | ---------------------------------- |
| 项目指令               | `AGENTS.md`                             | `bash scripts/sync-agent-rules.sh` |
| `/clone-website` 技能  | `.claude/skills/clone-website/SKILL.md` | `node scripts/sync-skills.mjs`     |

每个脚本都会自动重新生成对应平台的副本。原生直接读取源文件的代理无需重新生成。

## Star 历史

![Star 历史图表](https://raw.githubusercontent.com/JCodesMore/ai-website-cloner-template/master/docs/assets/star-history.png)

## 许可证

MIT

<sub>翻译版本：<a href="https://github.com/JCodesMore/ai-website-cloner-template/blob/master/README.ja.md">日本語</a> · <a href="https://github.com/JCodesMore/ai-website-cloner-template/blob/master/README.zh-CN.md">简体中文</a></sub>
