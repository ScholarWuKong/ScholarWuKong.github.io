# ScholarWuKong — 个人网站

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
│  └─ logo.png               # 黑白金箍图标（导航栏、favicon）
├─ assets/images/v3/         # 默认文章卡片图等
├─ assets/images/wukong/     # 首页主图与全站背景图
├─ assets/css/custom.css     # About 页图集样式
├─ layouts/partials/extend-head.html  # 生产环境注册 Service Worker
├─ layouts/partials/favicons.html     # 带版本参数的图标声明
├─ themes/blowfish/          # 主题（随项目保存，MIT 协议）
├─ i18n/zh.yaml              # 中文界面翻译
├─ static/                   # favicon、manifest、sw.js 和 /images/wukong 插画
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
series: ["C语言"]
series_order: 1
translationKey: "my-post"
summary: "一句话摘要。"
showTableOfContents: false
---
```

- 写草稿时 `draft: true`，发布时改成 `false`。
- 文章内图片放 `static/images/`，正文里用 `![说明](/images/xxx.png)`。
- 文章封面/卡片图片：在 `assets/` 下放图片，并在 front matter 写 `featureimage: "img/cover.png"`；不写则使用默认封面 `images/v3/tech-grid.svg`。
- 页面顶部会自动显示阅读进度、目录、阅读时间；关于页已在 front matter 里关闭了这些。

## 站内搜索

Blowfish 使用构建时生成的搜索索引，不需要数据库。点击右上角搜索按钮，或按 `/`、`Ctrl+K`（Mac 用 `⌘K`）打开搜索框，无需单独建搜索页。

## 修改外观与首页

- 主题颜色：`config/_default/params.toml` 里的 `colorScheme`（当前 `github`，可选 `ocean`、`blowfish`、`autumn`、`neon`、`terminal` 等，完整列表在 `themes/blowfish/assets/css/schemes/`）。
- 站名：`config/_default/languages.en.toml` 与 `languages.zh.toml` 的 `title`（当前英文 `ScholarWuKong`、中文 `学者悟空`）。
- 顶部图标：`assets/img/logo.png`；favicon 与 `static/site.webmanifest` 使用同一套黑白金箍图标。
- 默认深/浅色：`defaultAppearance`。
- 首页布局：`[homepage] layout` 当前为 Blowfish 自带的 `landing`；首页主图通过 `content/*/_index.md` 的 `heroImage` 指定，也可切到 `profile`、`hero`、`card`、`background`。
- 首页文案：`content/en/_index.md` 和 `content/zh/_index.md` 里的 `title`、`heroCaption`、`heroLead`、`heroButtons`。
- 作者名、一句话简介、社交链接：`config/_default/languages.en.toml` 和 `languages.zh.toml` 里的 `[params.author]`。
- 当前社交链接包含 GitHub、B站、知乎、小红书、抖音和微信公众号；平台图标在 `assets/icons/`。页脚图标由 `layouts/partials/extend-footer.html` 渲染。公众号二维码在 `static/images/wechat/wechat-qr.jpg`，显示在两个 About 页的“关注我 / Follow”区域，锚点为 `#wechat`。
- 首页正文：`content/en/_index.md` 和 `content/zh/_index.md`。

## 专栏与连载

- 专栏总览页：`content/en/columns/_index.md`、`content/zh/columns/_index.md`，页面模板为 `layouts/columns/list.html`。
- 散文是栏目（`categories`）：中文文章写 `categories: ["散文"]`，英文文章写 `categories: ["Essays"]`。
- 微积分、线代、C语言是连载（`series`）：文章写 `series` 和数字 `series_order`，例如中文 `series: ["微积分"]`、`series_order: 1`；英文用 `Calculus`、`Linear Algebra`、`C`。连载页和文章内的系列目录都会按 `series_order` 排序。
- 各专栏的说明页在 `content/*/categories/` 和 `content/*/series/` 下；新增专栏时，同步在总览页的 `columns` 列表里加一项。
- 顶部“专栏 / Columns”入口在 `config/_default/menus.en.toml` 和 `menus.zh.toml`。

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

- 首页主图：`assets/images/wukong/landscape-hero.jpg`，站长提供的横幅插画。
- About 页图集：`static/images/wukong/ink.jpg`、`pavilion.jpg`、`cave.jpg`、`portrait.jpg`、`wu-poster.jpg`，同样由站长提供；其中 `portrait.jpg` 带有 **BY ANDY** 署名，`wu-poster.jpg` 带有 **WU Creative Painting Studio** 署名。
- 站点图标：`assets/img/logo.png`，按你提供的金箍参考图制作的黑白图标（椭圆 + 两枚卷曲），用于导航栏 Logo、favicon 和 PWA 图标。
- 默认文章卡片图：`assets/images/v3/tech-grid.svg`，站点自绘的代码/网格风格 SVG。
- 全站背景：`assets/images/wukong/site-gallery-bg.jpg`，由站长提供的五张插画拼合并轻微模糊，通过 Blowfish 的 `backgroundCanvas` 显示在页面背景。
- 首页主图由 `content/*/_index.md` 的 `heroImage` 指定，图集在 `content/*/about.md` 中维护。
- 站内加入了 `static/sw.js`（通过 `layouts/partials/extend-head.html` 在生产环境注册），页面导航会优先走网络，避免浏览器一直显示旧版本；主题 CSS/JS 本身带指纹。GitHub Pages 的 CDN 仍可能在部署后短暂缓存旧页面，第一次可用强制刷新。
