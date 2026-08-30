import { Boxes, FileText, GitBranch, Paintbrush, ScanSearch } from 'lucide-react'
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
    title: '创建你自己的仓库副本',
    desc: '在本项目的 GitHub 页面点击 Use this template，再点击 Create a new repository。给新仓库起名，选择公开或私有。改动会保留在你自己的账号里，不会回流到主模板。',
    command: TEMPLATE_URL,
    lang: 'url',
  },
  {
    title: '在电脑上打开你的新仓库',
    desc: 'GitHub 创建副本后，点击 Code，用你喜欢的编码工具打开或克隆新仓库。如果使用终端，命令大致如下。',
    command:
      'git clone https://github.com/YOUR-USERNAME/YOUR-NEW-REPOSITORY.git\ncd YOUR-NEW-REPOSITORY',
    lang: 'bash',
  },
  {
    title: '安装依赖',
    desc: '进入项目目录后，安装全部依赖。',
    command: 'npm install',
    lang: 'bash',
  },
  {
    title: '启动你的 AI 代理',
    desc: '推荐使用 Claude Code（Opus 5 效果最佳）。',
    command: 'claude --chrome',
    lang: 'bash',
  },
  {
    title: '运行技能',
    desc: '把目标网址交给代理，支持一次传入多个网址。',
    command: '/clone-website <目标网址1> [<目标网址2> ...]',
    lang: 'skill',
  },
  {
    title: '自定义（可选）',
    desc: '基础克隆构建完成后，按你的需求继续修改。',
    lang: 'none',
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
  {
    name: 'GitHub Copilot',
    icon: 'githubcopilot',
    url: 'https://github.com/features/copilot',
  },
  { name: 'Kiro', icon: 'kiro', url: 'https://kiro.dev/' },
  { name: 'Cursor', icon: 'cursor', url: 'https://cursor.com/' },
  { name: 'Windsurf', icon: 'windsurf', url: 'https://codeium.com/windsurf' },
  {
    name: 'Gemini CLI',
    icon: 'googlegemini',
    url: 'https://github.com/google-gemini/gemini-cli',
  },
  { name: 'Cline', icon: 'cline', url: 'https://github.com/cline/cline' },
  {
    name: 'Roo Code',
    icon: 'roocode',
    url: 'https://github.com/RooCodeInc/Roo-Code',
  },
  { name: 'Continue', icon: 'continue', url: 'https://continue.dev/' },
  {
    name: 'Amazon Q',
    icon: 'amazonq',
    url: 'https://aws.amazon.com/q/developer/',
  },
  {
    name: 'Augment Code',
    icon: 'augmentcode',
    url: 'https://www.augmentcode.com/',
  },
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
  { name: 'shadcn/ui', icon: 'shadcnui', desc: 'Radix 原语 + Tailwind CSS v4' },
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
  design-references/# 截图
AGENTS.md           # 代理指令（单一事实来源）
CLAUDE.md           # Claude Code 配置（导入 AGENTS.md）
GEMINI.md           # Gemini CLI 配置（导入 AGENTS.md）`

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
  '目标网站的公开网址',
] as const

export type PipelineStage = {
  name: string
  icon: LucideIcon
  desc: string
}

export const pipelineStages: PipelineStage[] = [
  {
    name: '侦察',
    icon: ScanSearch,
    desc: '截图、提取设计令牌、交互扫描（滚动、点击、悬停、响应式）',
  },
  {
    name: '基础搭建',
    icon: Paintbrush,
    desc: '更新字体、颜色、全局样式，下载所有资源',
  },
  {
    name: '组件规范',
    icon: FileText,
    desc: '写出详细的规范文件（docs/research/components/），包含精确的 computed CSS 值、状态、行为和内容',
  },
  {
    name: '并行构建',
    icon: GitBranch,
    desc: '在 git worktrees 中分派构建代理，每个区块或组件一个',
  },
  {
    name: '组装与 QA',
    icon: Boxes,
    desc: '合并 worktrees，接入页面，对原站运行视觉差异比对',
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
