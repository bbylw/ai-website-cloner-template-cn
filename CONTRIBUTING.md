# 贡献指南

本站是 [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template)
的中文落地页，一个纯静态单页应用。改动前请先读「约定」一节 —— 本项目有几条不常规的
决定（本地化资源、不用动画库），违反它们会悄悄把体积和请求数拉回去。

## 环境

- **包管理器固定为 Bun**。仓库只有 `bun.lock`，不要生成 `package-lock.json` 或 `yarn.lock`。
- Node.js ≥ 22（见 `package.json` 的 `engines`）。

## 命令

| 命令 | 作用 |
| --- | --- |
| `bun run dev` | 开发服务器（localhost:5173） |
| `bun run build` | `tsc -b` 类型检查 + 生产构建 → `dist/` |
| `bun run preview` | 预览构建产物 |
| `bun run lint` | oxlint |
| `bun run typecheck` | TypeScript 检查 |
| `bun run check` | lint + typecheck + build，提交前必跑 |
| `bun run images` | 重新生成多尺寸 AVIF/WebP 与社交分享图 |

## 结构

```
src/
  App.tsx                    # 区块堆叠顺序 + 跳转到主内容的 skip link
  index.css                  # Tailwind v4 入口、设计令牌、动画 keyframes
  lib/site-data.ts           # 全部文案与数据（单一来源）
  components/
    sections/                # 一文件一个区块，按 App.tsx 顺序排列
    ui/                      # shadcn/ui 原语（由 shadcn CLI 生成，少手工改）
    brand-icon.tsx           # 品牌图标（本地资源 + 首字母回退）
    responsive-image.tsx     # AVIF → WebP → JPEG 兜底
    reveal.tsx               # 滚动入场（IntersectionObserver）
    code-block.tsx           # 带复制按钮的代码块
assets/images/               # 图片源文件，不进 dist
public/
  brand/{slug}.svg           # 本地化的品牌图标
  images/optimized/          # 构建产物，需提交
  seo/og-image.jpg           # 社交分享图
scripts/optimize-images.mjs  # 图片管线
```

## 约定

### 1. 文案与数据集中在 `src/lib/site-data.ts`

导航、快速开始步骤、支持的平台、技术栈、流水线阶段、适用场景、项目结构树、命令片段
都从这里导出。改内容基本不需要碰组件。新写区块时，把文案放进这个文件，组件只负责排版。

### 2. 区块按文件划分，导航走锚点

`src/components/sections/` 下每文件一个区块，在 `App.tsx` 中顺序堆叠；全站无路由。
新增区块时：给 `<section>` 一个 `id`，并把条目加进 `site-data.ts` 的 `navLinks`
（页头与页脚都读它，会自动同步）。粘顶头部已用 `scroll-padding-top` 让出空间，
不需要手动加偏移。

### 3. 品牌图标必须本地化，禁止第三方 CDN

图标是 `public/brand/{slug}.svg`，由 `brand-icon.tsx` 的 `LOCAL_ICONS` 白名单控制。
不在白名单里的 slug 会渲染首字母方块，**不会**发起任何网络请求。

三个来源渠道（Simple Icons 并未收录全部相关品牌）：

1. `https://cdn.simpleicons.org/{slug}/ffffff`
2. 项目官方仓库或官网 favicon（如 `augmentcode.com/favicon.svg`）
3. [lobe-icons](https://github.com/lobehub/lobe-icons)

下载后需规范化，否则在 `<img>` 中会出问题：

- 根节点 `fill="#ffffff"`，图形元素不写 `fill`，靠继承
- 删除内嵌 `<style>` —— `<img>` 里的 SVG 有独立的媒体上下文，
  基于 `prefers-color-scheme` 的配色会跟用户系统主题走，在暗色站点上可能变黑
- `fill="currentColor"` 同理会解析成黑色，必须改成具体色值
- 保留 `viewBox`（缺失时图标不会随 CSS 尺寸缩放）；原图只有 `width`/`height` 的要补上
- 有品牌色底块的官方图标（如 AWS 架构图标）裁掉底块，只留单色图形

最后把 slug 加进 `LOCAL_ICONS`（保持字母序）。

### 4. 图片走管线，源图不放 `public`

源图放 `assets/images/`（不会被 Vite 复制进 `dist`），`bun run images` 生成
`public/images/optimized/{name}-{width}.{avif,webp}` 和一张 1280 宽的 JPEG 兜底，
外加 `public/seo/og-image.jpg`。

页面统一用 `ResponsiveImage`，需提供 `widths`、`sizes`、真实固有 `width`/`height`
（防止布局偏移）、`fallback`，首屏关键图加 `priority`。

新增图片：把源文件放进 `assets/images/` → 跑 `bun run images` → 在组件里接
`ResponsiveImage` → **连同 `public/images/optimized/` 下的产物一起提交**
（CI 不运行图片脚本）。

### 5. 不引入动画库

入场动效用 CSS + IntersectionObserver，已在 `index.css` 中定义：

- `.reveal` / `.reveal-in` —— 滚动进入视口（由 `Reveal` 组件切换，`delay` 走 `transition-delay`）
- `.anim-enter` / `.anim-enter-delay` —— 首屏元素加载即播放
- `.anim-typing` —— 打字机，动画参数由组件以自定义属性注入

所有动效在 `prefers-reduced-motion: reduce` 下必须降级。这也是用自定义属性
（`--typed-anim`）而非内联 `animation` 的原因：内联样式优先级高于媒体查询，
会让降级失效。

### 6. 无障碍基线

- 图标一律是装饰性的：`alt=""` + `aria-hidden`，可访问名称由外层链接或可见文本承担
- 交互元素要有可见焦点样式；`aria-expanded` / `aria-controls` 配套的控件要成对出现
- 状态变化（如复制成功）用 `aria-live` 区域播报

### 7. 设计令牌优先于硬编码色值

表面色定义在 `index.css` 的 `:root`，再由 `@theme inline` 映射成 Tailwind 颜色
（如 `--inset` → `bg-inset`）。写组件时用令牌（`bg-card`、`bg-inset`、
`text-muted-foreground`），不要直接写 `oklch(...)`。目前只有 hero 背景光晕与 CTA
渐变保留了字面量 —— 它们嵌在 gradient 函数里，替换后可读性反而更差。

## 代码风格

- 类型导入必须写 `import type`（`verbatimModuleSyntax` 开启）
- `erasableSyntaxOnly` 开启：不能用 `enum`、`namespace`、构造函数参数属性
- 路径别名 `@/*` → `src/*`
- 组件用 `function` 声明 + 具名导出
- 类名合并用 `cn()`；多变体组件用 `cva`（见 `brand-icon.tsx`）
- 注释写中文，解释「为什么」而不是复述代码

## 质量门禁

提交前 `bun run check` 必须通过 —— CI 跑的是同一条命令。

oxlint 目前有 **3 条警告**，来自 shadcn 生成的文件同时导出组件与 variants
（`button`、`badge`、`tabs`）。这是上游的固定形态，不要为了消警告去改这些文件，
否则后续 `shadcn add` 会产生冲突。新增问题才需要修。

## 部署

推送到 `main` 会触发 `.github/workflows/deploy.yml`：
`bun install --frozen-lockfile` → `bun run check` → 上传 `dist` → GitHub Pages，
线上域名 `cloner.ndjp.net`（见 `public/CNAME`）。

两个容易踩的点：

- 改依赖后要跑 `bun install` 更新 `bun.lock`，否则 CI 的 `--frozen-lockfile` 会失败
- `dist/` 已被 `.gitignore` 忽略；`public/` 下的产物（含 `images/optimized`）必须提交

## 同步上游

上游仓库为 [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template)，
默认分支 `master`（本仓库为 `main`），当前同步至 v0.6.2。上游更新时按以下范围同步：

1. `README.md`（简体中文翻译）、`CHANGELOG.md`、`LICENSE`、`SECURITY.md`
2. `.agents/skills/clone-website/`（canonical 技能与检查参考）、`.claude/commands/clone-website.md`
3. `src/lib/site-data.ts` 中的文案、平台、技术栈、流水线、项目结构与命令
4. `.github/` 模板与 Docker 配置；CI 分支与包管理器需适配本仓库（`main` + Bun）

保留的本地化差异：Vite 单页落地页架构、Bun/oxlint 工具链、本地化品牌 SVG、
多尺寸优化图片、无页脚技术栈署名，以及不随上游移除的中文 README。
