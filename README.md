# Scholar Wukong — 个人网站

一个基于 **Hugo + PaperMod** 的中英双语个人网站。

- 英文首页：`/`
- 中文首页：`/zh/`
- 主题：PaperMod（简约白、默认浅色、支持深色切换）
- 目前内容：首页简介、About、第一篇文章、搜索页

## 目录结构

```
scholarwukong/
├─ hugo.toml                 # 站点配置（标题、菜单、双语、首页信息）
├─ content/
│  ├─ en/                    # 英文内容
│  │  ├─ posts/              # 英文文章
│  │  ├─ about.md
│  │  └─ search.md
│  └─ zh/                    # 中文内容
│     ├─ posts/              # 中文文章
│     ├─ about.md
│     └─ search.md
├─ themes/PaperMod/          # 主题（已随项目保存，可直接改）
├─ assets/css/extended/      # 自定义样式
├─ layouts/_partials/        # 覆盖主题的小模板
├─ static/                   # 图片、favicon 等静态文件
├─ .github/workflows/        # GitHub Pages 自动部署
└─ preview.cmd               # Windows 本地预览脚本
```

## 本地预览

双击项目里的 `preview.cmd`，或在本目录运行：

```
D:\DeepSeek\.tools\hugo\hugo.exe server --bind 127.0.0.1 --port 1313 --cacheDir D:\DeepSeek\scholarwukong\.hugo-cache
```

然后浏览器打开 <http://localhost:1313>。

> 本机的 Hugo 放在 `D:\DeepSeek\.tools\hugo\hugo.exe`，没有写进系统 PATH；换电脑时需要重新安装 Hugo（版本 0.158+，建议 extended）。

## 写新文章

中英文各建一个文件，路径一一对应，并写相同的 `translationKey`，两种语言就能互相切换：

| 中文 | 英文 |
|---|---|
| `content/zh/posts/my-post.md` | `content/en/posts/my-post.md` |

文章头部示例：

```yaml
---
title: "文章标题"
date: 2026-12-15
draft: false
tags: ["学习"]
categories: ["笔记"]
translationKey: "my-post"
summary: "一句话摘要。"
---
```

图片放 `static/images/`，文章里用 `![说明](/images/xxx.png)` 引用。写草稿时把 `draft: true`，就不会发布。

## 修改首页简介

在 `hugo.toml` 中：

- 英文首页：`[languages.en.params.homeInfoParams]`
- 中文首页：`[languages.zh.params.homeInfoParams]`
- 关于页：`content/en/about.md`、`content/zh/about.md`

## 部署到 GitHub Pages

1. 在 GitHub 新建公开仓库 `scholarwukong.github.io`（不要勾选 Initialize with README）。
2. 在本目录执行：

   ```
   git init -b main
   git add .
   git commit -m "Initial site"
   git remote add origin https://github.com/scholarwukong/scholarwukong.github.io.git
   git push -u origin main
   ```

3. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
4. 等待 Actions 完成，访问 <https://scholarwukong.github.io>。

## 以后绑定 scholarwukong.com

域名买好后：

1. GitHub 仓库 **Settings → Pages → Custom domain** 填 `scholarwukong.com` 并保存。
2. 在域名 DNS 里为 `@` 添加 4 条 A 记录（GitHub Pages IP）：
   `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`；
   `www` 添加 CNAME 指向 `scholarwukong.github.io`。
3. 等 DNS 生效后，在 Pages 里勾选 **Enforce HTTPS**。
4. 把 `hugo.toml` 顶部的 `baseURL` 改成 `https://scholarwukong.com/`（工作流会按 Pages 设置自动覆盖）。

## 后续计划（占位）

- 加 favicon / 头像
- 公众号入口
- 更多文章与项目页
