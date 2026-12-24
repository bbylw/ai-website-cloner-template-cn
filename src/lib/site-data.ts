import { Blocks, GitCompareArrows, Map, ScanSearch } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const REPO_URL = 'https://github.com/JCodesMore/ai-website-cloner-template'
export const TEMPLATE_URL = `${REPO_URL}/generate`
export const LICENSE_URL = `${REPO_URL}/blob/master/LICENSE`
export const DISCORD_URL = 'https://discord.gg/hrTSX5yTpB'
export const VIDEO_URL = 'https://youtu.be/O669pVZ_qr0'
export const CLAUDE_DOCS_URL = 'https://docs.anthropic.com/en/docs/claude-code'

export const navLinks = [
  { href: '#demo', label: '演示' },
  { href: '#quick-start', label: '快速开始' },
  { href: '#platforms', label: '支持的平台' },
  { href: '#how-it-works', label: '工作原理' },
  { href: '#scenarios', label: '适用边界' },
  { href: '#stack', label: '技术栈' },
] as const

export type QuickStartStep = {
  title: string
  desc: string
  command?: string
  lang: string
}

export const quickStartSteps: QuickStartStep[] = [
  {
    title: '让代理搭建项目（推荐）',
    desc: '把下面这段提示词粘贴到 Codex、Claude Code 或你常用的编码代理中，它会克隆仓库、移除 origin、安装依赖并运行检查。',
    command:
      'Set up https://github.com/JCodesMore/ai-website-cloner-template\nas a standalone project in a new folder on my computer.\nAsk me where to put it. Clone the repository, remove its origin remote,\ninstall dependencies, and run npm run check. Leave it ready for me\nto clone a website.',
    lang: 'text',
  },
  {
    title: '或自己创建 GitHub 仓库',
    desc: '点击 Use this template 创建你自己的副本，起名后点击 Create repository。再把新仓库链接交给代理，让它克隆到本地、安装依赖并运行 npm run check。',
    command: TEMPLATE_URL,
    lang: 'url',
  },
  {
    title: '运行技能，克隆网站',
    desc: '在启用浏览器访问能力的代理中打开项目，运行下方命令。把网址替换成你想重建的网站；构建完成后，可继续让代理按需调整。',
    command: '/clone-website https://example.com',
    lang: 'skill',
  },
]

export type Agent = {
  name: string
  icon: string
  url: string
  recommended?: boolean
}

export const agents: Agent[] = [
  {
    name: 'Claude Code',
    icon: 'claude',
    url: CLAUDE_DOCS_URL,
    recommended: true,
  },
  { name: 'Codex CLI', icon: 'openai', url: 'https://github.com/openai/codex' },
  { name: 'OpenCode', icon: 'opencode', url: 'https://opencode.ai/' },
  { name: 'Cursor', icon: 'cursor', url: 'https://cursor.com/' },
]

export type StackItem = {
  name: string
  icon: string
  desc: string
}

export const stackItems: StackItem[] = [
  {
    name: 'Next.js 16',
    icon: 'nextdotjs',
    desc: 'App Router，React 19，TypeScript strict 严格模式',
  },
  {
    name: 'shadcn/ui',
    icon: 'shadcnui',
    desc: 'Base UI 原语 + Tailwind CSS v4',
  },
  { name: 'Tailwind CSS v4', icon: 'tailwindcss', desc: 'oklch 设计令牌' },
  {
    name: 'Lucide React',
    icon: 'lucide',
    desc: '默认图标，克隆过程中会被提取出的 SVG 替换',
  },
]

export const projectTree = `src/
  app/              # Next.js 路由
  components/       # React 组件
    ui/             # shadcn/ui 原语
    sites/<site>/   # 源站专属组件与提取出的 SVG
  lib/utils.ts      # cn() 工具函数
  types/            # TypeScript 接口
  hooks/            # 自定义 React hooks
public/
  sites/<site>/     # 图片、字体、视频等资源
docs/
  research/<site>/  # 页面简报、资源映射与检查证据
  design-references/# 截图
.agents/skills/
  clone-website/    # canonical 技能与检查参考
.claude/commands/
  clone-website.md  # Claude Code 薄桥接
AGENTS.md           # 代理指令（单一事实来源）
CLAUDE.md           # Claude Code 配置（导入 AGENTS.md）`

export const localCommands = `npm run dev       # 启动开发服务器
npm run build     # 生产构建
npm run lint      # ESLint 检查
npm run typecheck # TypeScript 检查
npm run check     # 运行 lint + typecheck + build`

export const dockerCommands = `docker compose up app --build # 构建并运行应用
docker compose up dev --build # 在 3001 端口以开发模式运行应用`

export const prerequisites = [
  'Node.js 24 或更高版本',
  '一个 AI 编码代理（见下方支持的平台）',
] as const

export type PipelineStage = {
  name: string
  icon: LucideIcon
  desc: string
}

export const pipelineStages: PipelineStage[] = [
  {
    name: '映射',
    icon: Map,
    desc: '把源网址映射到本地路由，明确每个页面拥有的文件，并保留已有工作成果。',
  },
  {
    name: '观察',
    icon: ScanSearch,
    desc: '检查桌面与移动端、真实资源与字体及不同状态；把每次观察视为一条规则的样本，改变宽高、输入与状态找出驱动变化的真正原因。',
  },
  {
    name: '构建',
    icon: Blocks,
    desc: '先建立字体、全局样式与覆盖所有状态的共享组件，再用真实内容与资源实现完整区块和可工作的交互。',
  },
  {
    name: '比对与修复',
    icon: GitCompareArrows,
    desc: '在相同视口、滚动位置与状态下并排比对，先修几何、缺失层级与排版，再打磨间距与动效，最后跑生产构建检查。',
  },
]

export type Scenario = {
  title: string
  desc: string
}

export const useCases: Scenario[] = [
  {
    title: '平台迁移',
    desc: '把你拥有的站点从 WordPress、Webflow 或 Squarespace 重建成现代的 Next.js 代码库。',
  },
  {
    title: '丢失源码',
    desc: '站点还在线，但仓库没了、开发者离职了，或技术栈老旧。用现代格式把代码找回来。',
  },
  {
    title: '学习',
    desc: '通过真实的代码，剖析生产站点如何实现特定布局、动画和响应式行为。',
  },
]

export const notForCases: Scenario[] = [
  {
    title: '钓鱼或冒充',
    desc: '本项目不得用于欺骗目的、冒充或任何违法活动。',
  },
  {
    title: '把他人的设计据为己有',
    desc: '商标、品牌素材和原创文案归其所有者所有。',
  },
  {
    title: '违反服务条款',
    desc: '有些站点明确禁止抓取或复制。请先确认。',
  },
]
