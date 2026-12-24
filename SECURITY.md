# 安全策略

## 支持版本

本仓库是上游 [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template)
的简体中文落地页，不是独立发行的模板版本。模板代码与依赖的安全修复由上游在
`master` 分支维护；本站的更新跟随上游同步。

## 报告漏洞

请勿在公开 Issue、Pull Request、Discussion 或 Discord 消息中披露漏洞细节。

- **模板本体（克隆工作流、Next.js 脚手架、Docker 配置等）**：请通过上游的
  [私有漏洞报告](https://github.com/JCodesMore/ai-website-cloner-template/security/advisories/new)
  私有表单报告。
- **本中文落地页（Vite 站点、本地化资源、中文文案）**：请通过本仓库 GitHub 的
  私有漏洞报告表单提交，并附上复现步骤与影响范围。

我们会尽快确认、调查，并在公开披露前与你协调。

## 报告范围

- 模板与本站随仓库发布的代码、依赖和默认配置
- AI 代理指令中引入的具体安全漏洞
- 可能导致派生项目不安全的仓库配置

超出范围的报告包括：克隆生成的目标网站代码、第三方服务、无关网站的漏洞，
以及未证明对模板或本站有实际影响的自动化审计输出。

## 合规使用

本项目仅用于授权开发、迁移、恢复与学习。禁止用于钓鱼、冒充或其他违法用途，
详见 [README.md](README.md#不适用于)。
