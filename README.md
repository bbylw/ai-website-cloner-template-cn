# AI Website Cloner 中文落地页

基于 `../README.md`（AI Website Cloner Template 项目文档）构建的中文单页网站。

## 技术栈

- Bun（包管理与脚本运行）
- Vite 8 + React 19 + TypeScript 7（原生编译器，strict）
- Tailwind CSS v4（oklch 设计令牌，Vite 插件方式接入）
- shadcn/ui（Button / Card / Badge / Tabs / Accordion / Scroll Area，已深度定制暗色主题）
- Motion（滚动进入动画、Hero 打字机，均遵循 `prefers-reduced-motion`）
- Geist / Geist Mono 自托管字体 + 中文系统字体栈

## 开发

```bash
bun install     # 首次克隆后安装依赖
bun run dev     # 启动开发服务器
```

## 验证与构建

```bash
bun run lint       # oxlint 检查
bun run typecheck  # TypeScript 检查
bun run build      # 生产构建（tsc -b && vite build）
bun run check      # lint + typecheck + build 一次跑完
bun run preview    # 本地预览构建产物
```

## 结构

- `src/lib/site-data.ts`：全部文案与链接数据（单一事实来源）
- `src/components/sections/`：页面区块（Hero、演示、快速开始、平台、工作原理、场景、技术栈、Star 历史、CTA、页脚）
- `src/components/ui/`：shadcn/ui 原语
- `public/images/`：真实素材（原站对比图、Star 历史图）与生成的概念图

主题锁定为暗色（`index.html` 上的 `class="dark"`），强调色为终端绿，色板定义在 `src/index.css` 的 CSS 变量中。
