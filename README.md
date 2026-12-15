# Scholar Wukong — 个人网站

一个基于 **Hugo + Blowfish** 的中英双语个人网站，已经部署在 GitHub Pages。

- 英文主页：<https://scholarwukong.com/>
- 中文主页：<https://scholarwukong.com/zh/>
- 主题：Blowfish v3（landing 首页、默认浅色、支持深色切换）
- 功能：中英双语、站内搜索、标签/分类、RSS、阅读进度等
- 仓库：<https://github.com/ScholarWuKong/ScholarWuKong.github.io>
- 本地项目位置：`D:\ScholarWuKong\scholarwukong.com`
- 学习资料仓库：<https://github.com/ScholarWuKong/ScholarWuKong-In-UESTC>

## 目录结构

```
scholarwukong.com/
├─ config/_default/
│  ├─ hugo.toml              # 站点基础配置（baseURL、多语言、输出）
│  ├─ params.toml            # 主题外观、首页布局、搜索等
│  ├─ languages.en.toml      # 英文：作者、简介、日期格式
│  ├─ languages.zh.toml      # 中文：作者、简介、日期格式
│  ├─ menus.en.toml          # 英文导航
│  ├─ menus.zh.toml          # 中文导航
│  └─ markup.toml            # Markdown 渲染配置
├─ content/
│  ├─ en/                    # 英文内容
│  │  ├─ _index.md           # 英文首页简介
│  │  ├─ posts/              # 英文文章
│  │  └─ about.md
│  └─ zh/                    # 中文内容
│     ├─ _index.md           # 中文首页简介
│     ├─ posts/              # 中文文章
│     └─ about.md
├─ assets/img/
│  ├─ avatar.png             # 头像（AI 生成的齐天大圣艺术图）
│  └─ jingu.svg              # 顶部金箍图标（矢量）
├─ assets/images/v3/         # landing 背景、hero 图与 Wukong 主题图
├─ themes/blowfish/          # 主题（随项目保存，MIT 协议）
├─ i18n/zh.yaml              # 中文界面翻译
├─ static/                   # favicon 等静态文件
├─ .github/workflows/         # GitHub Pages 自动部署
└─ preview.cmd               # Windows 本地预览脚本
```

## 本地预览

双击项目里的 `preview.cmd`，或在本目录运行：

```
D:\ScholarWuKong\scholarwukong.com\.tools\hugo\hugo.exe server --source D:\ScholarWuKong\scholarwukong.com --bind 127.0.0.1 --port 1313 --cacheDir D:\ScholarWuKong\scholarwukong.com\.hugo-cache
```

然后打开 <http://localhost:1313/>。

> 本机 Hugo 放在项目内的 `.tools\hugo\hugo.exe`（已被 `.gitignore` 忽略），没有写进系统 PATH；换电脑时需要安装 Hugo Extended（建议 0.172.x）。

## 写新文章

中英文各建一个文件，路径一一对应，并写相同的 `translationKey`。Blowfish 会在语言切换和文章翻译链接里自动关联它们：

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
showTableOfContents: false
---
```

- 写草稿时 `draft: true`，发布时改成 `false`。
- 文章内图片放 `static/images/`，正文里用 `![说明](/images/xxx.png)`。
- 文章封面/卡片图片：在 `assets/` 下放图片，并在 front matter 写 `featureimage: "img/cover.png"`；不写则使用默认封面 `images/v3/wukong-hero.jpg`。
- 页面顶部会自动显示阅读进度、目录、阅读时间；关于页已在 front matter 里关闭了这些。

## 站内搜索

Blowfish 使用构建时生成的搜索索引，不需要数据库。点击右上角搜索按钮，或按 `/`、`Ctrl+K`（Mac 用 `⌘K`）打开搜索框，无需单独建搜索页。

## 修改外观与首页

- 主题颜色：`config/_default/params.toml` 里的 `colorScheme`（当前 `burufugu`，可选 `ocean`、`blowfish`、`autumn`、`neon` 等，完整列表在 `themes/blowfish/assets/css/schemes/`）。
- 站名：`config/_default/languages.en.toml` 与 `languages.zh.toml` 的 `title`（当前英文 `Wukong`、中文 `悟空`）。
- 顶部图标：`assets/img/jingu.svg`；favicon 与 `static/site.webmanifest` 使用同一套金箍图标。
- 默认深/浅色：`defaultAppearance`。
- 首页布局：`[homepage] layout`（当前 `landing`；也可用 `profile`、`hero`、`card`、`background`）。
- 用户头像：`assets/img/avatar.png`。
- 作者名、一句话简介、社交链接：`config/_default/languages.en.toml` 和 `languages.zh.toml` 里的 `[params.author]`。
- 首页正文：`content/en/_index.md` 和 `content/zh/_index.md`。

## 学习资料仓库

课程资料和学习笔记放在同一父目录下的 `ScholarWuKong-In-UESTC`，GitHub 仓库为
<https://github.com/ScholarWuKong/ScholarWuKong-In-UESTC>。网站导航、首页按钮、首页卡片和关于页都放了入口。

## 发布更新

本地改完后：

```bash
cd D:\ScholarWuKong\scholarwukong.com
git add .
git commit -m "new post"
git push
```

GitHub Actions 会自动构建并部署，约 1 分钟后线上更新。如果 push 失败，多半是网络问题，重试或临时用代理即可。

也可以直接在 GitHub 网页上编辑 `content/zh/posts/xxx.md` 并提交。

## 域名与部署

- 域名 `scholarwukong.com` 已绑定：阿里云 DNS 中 `@` 有 4 条 A 记录指向 GitHub Pages，`www` CNAME 指向 `scholarwukong.github.io`。
- GitHub 仓库 **Settings → Pages** 使用 **GitHub Actions** 作为发布源，自定义域名为 `scholarwukong.com`。
- HTTPS 证书由 GitHub Pages 自动签发，不需要在阿里云购买 SSL。
- GitHub Pages 的 HTTPS 证书只覆盖 `scholarwukong.com`，`www` 的 HTTPS 证书若报错，先使用裸域；如持续存在，可重新触发证书签发或只保留裸域。

## 主题来源

主题文件来自 [nunocoracao/blowfish](https://github.com/nunocoracao/blowfish)（MIT）。当前保存的是 2026-12-15 的 `main`（commit `4d8fa26`）。升级时用新版主题文件替换 `themes/blowfish/` 后重新构建即可。

## 图片来源

网站里的齐天大圣形象是 AI 生成的原创数字艺术图，不是影视剧、游戏原画或古版画：

- 顶部金箍图标：站点自行绘制的 SVG，用于导航栏 Logo、favicon 和 PWA 图标。
- 首页 hero 图、头像和 About 页插图：使用 Pollinations（Flux）生成的齐天大圣主题图，经过裁剪和背景合成。生成后已去掉服务水印，仅用于个人站点。
- 若以后想换成具体的影视、游戏或画师作品，先确认图片授权，再替换 `assets/images/v3/wukong-hero.jpg`、`assets/img/avatar.png`、`static/images/wukong/wukong-art.jpg` 这三个文件。
