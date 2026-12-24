# AI Website Cloner Template · 中文落地页

本仓库是 [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template)
（v0.6.2）的简体中文社区落地页，纯静态单页应用。模板本体的克隆工作流、Docker 配置、
安全策略与变更日志均从上游同步；本仓库负责中文展示与本地化资源。

## Tech Stack

- **Framework:** Vite 8 + React 19 + TypeScript strict
- **UI:** shadcn/ui（Radix 原语 + Tailwind CSS v4，oklch 设计令牌）
- **Icons:** Lucide React + `public/brand/` 本地化品牌 SVG
- **Package manager:** Bun（`bun.lock` 为唯一锁文件）
- **Lint:** oxlint

## Commands

- `bun run dev` — 开发服务器
- `bun run lint` — oxlint 检查
- `bun run typecheck` — TypeScript 检查
- `bun run build` — 生产构建（`dist/`）
- `bun run check` — lint + typecheck + build
- `bun run images` — 重新生成多尺寸 AVIF/WebP 与社交分享图

## Code Style

- TypeScript strict mode，无 `any`
- 文案与数据集中在 `src/lib/site-data.ts`，组件只负责排版
- 每个区块一个文件，位于 `src/components/sections/`，在 `src/App.tsx` 中按序堆叠
- 品牌图标必须本地化，禁止第三方 CDN；见 `CONTRIBUTING.md`

## Project Structure

```
src/
  App.tsx                    # 区块堆叠顺序 + skip link
  index.css                  # Tailwind v4 入口、设计令牌、动画
  lib/site-data.ts           # 全部文案与数据（单一来源）
  components/
    sections/                # 一文件一个区块
    ui/                      # shadcn/ui 原语
    brand-icon.tsx           # 本地品牌图标
assets/images/               # 图片源文件，不进 dist
public/
  brand/                     # 本地化品牌 SVG
  images/optimized/          # 多尺寸 AVIF/WebP/JPEG
.agents/skills/clone-website/ # 上游 canonical 克隆技能（同步镜像）
.claude/commands/clone-website.md # Claude Code 薄桥接
```

## Upstream Sync

上游模板（Next.js 16 + React 19 + Base UI + Tailwind v4）的内容更新同步到：

- `README.md`（简体中文翻译）、`CHANGELOG.md`、`LICENSE`、`SECURITY.md`
- `.agents/skills/clone-website/` 与 `.claude/commands/clone-website.md`
- `src/lib/site-data.ts` 中的文案、平台、技术栈、流水线与项目结构

若要基于模板真正克隆网站，请使用上游模板仓库的 `main` 对应分支 `master`；
本仓库的 `.agents/skills/clone-website/` 保留上游 canonical 技能作为同步镜像。
