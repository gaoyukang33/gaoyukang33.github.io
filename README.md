# Yukang Gao — 个人主页（本地静态版）

参考 `http://ruoqu.cc/` 的版式做的一版本地网站，使用纯 HTML/CSS/JS，**不需要 Node、Ruby 或任何构建步骤**。样式基于 al-folio（MIT），字体和图标已全部放到本地，断网也能正常预览。

## 现在怎么看

本地服务器已经在运行：

<http://127.0.0.1:8000>

如果服务器停了，在当前项目目录重新启动即可：

```bash
# 在 personal-website 目录内
python3 -m http.server 8000 --bind 127.0.0.1
```

也可以直接双击 `index.html` 打开，但用本地服务器更接近正式上线后的效果。

## 页面结构

| 文件 | 内容 |
| --- | --- |
| `index.html` | About：简介、news 摘要、selected publications、education、社交链接 |
| `publications.html` | 全部论文，按年份分组，支持筛选和展开摘要 |
| `news.html` | 全部 news |
| `assets/css/main.css` | al-folio 的基础样式（版式、导航、按钮、论文列表等） |
| `assets/css/site.css` | 本站在基础样式上的补充样式，比如字体、搜索弹窗、主题适配 |
| `assets/js/site.js` | 深色模式、搜索、摘要展开、论文筛选、移动端导航等交互 |
| `assets/img/profile.jpg` | 头像 |
| `assets/img/publication_preview/` | 论文缩略图 |
| `assets/img/education/` | 教育经历 logo |

直接修改 HTML 文件即可，没有编译过程。

## 当前内容来源

这是第一版，内容不是我编的，是从公开信息整理出来的，方便你直接在真实内容上改：

- 姓名、HKUST (Guangzhou) / Harbin Institute of Technology 教育经历、GitHub / Google Scholar 链接：来自 `github.com/gaoyukang33`、项目主页以及公开的 OpenReview 资料。
- 论文标题、作者、摘要、venue、链接和缩略图：来自你的论文项目主页 / arXiv / GitHub 仓库。
- 头像：目前用的是你 GitHub 的头像，建议换成正式的个人照片。
- 简介下方的社交按钮：Google Scholar 和 GitHub 来自你的公开主页，LinkedIn 来自你提供的链接，邮箱使用的是 `ygao489@connect.hkust-gz.edu.cn`。X 等还没有加。
- news 的时间与措辞，以及 “MPhil Student” 的展示方式，建议你确认一遍。

## 后续常见修改

### 头像

目前首页不显示头像，`assets/img/profile.jpg` 仍保留在资源目录里但未被页面使用。

### 改主题色

编辑 `assets/css/main.css` 开头的变量：

```css
:root {
  --global-theme-color: #9c5b3f;
  --global-hover-color: #7e4a33;
}
```

深色模式的对应颜色在同文件的 `[data-theme=dark]` 规则里。

### 改论文

论文内容目前出现在两处：

1. `index.html` 的 `selected publications` 区域
2. `publications.html` 的完整列表

另有搜索索引在 `assets/js/site.js` 的 `searchIndex` 数组里。改论文标题 / 名称后，这三处要一起改。作者后的 `*` 表示共一作者，`†` 表示通讯作者；首页和 publications 页面都同步标注。论文标题本身是蓝色链接，点击会打开对应的 arXiv 页面。

论文缩略图现在**保留原始比例完整显示**，图片列占 1/3。想调图片大小可以改 `assets/css/site.css` 里的 `.col-sm-4` 宽度比例；`.preview` 目前不强制裁切。缩略图左上角的会议 / arXiv 标签是每个 `<figure>` 里的 `.pub-badge`，样式在同文件的 `.pub-badge` 规则里。UMR 用的是视频素材：`assets/video/umr.mp4`，封面为 `assets/img/publication_preview/umr-poster.jpg`（来自 [Ingrid Yu 的主页](https://ingrid789.github.io/IngridYu/)）。HandQuery 也使用视频素材（Counter-Strike 2 演示）：`assets/video/handquery.mp4` 和 `assets/img/publication_preview/handquery-poster.jpg`（来自 [HandQuery 项目页](https://reconworldlab.github.io/handquery/)）。InterWeave 使用 teaser 视频的 720p 版本：`assets/video/interweave.mp4`，封面为 `assets/img/publication_preview/interweave-poster.webp`（来自 [InterWeave 项目页](https://gaoyukang33.github.io/InterWeave.web/)）。

### 改 news

- 首页摘要：`index.html` 的 `.news` 表格
- 全部 news：`news.html`

### 换首页文件

如果以后想把 favicon、OG 信息、搜索索引等也一起调整，主要入口分别是：

- `assets/img/usagi-favicon-16.png` / `usagi-favicon-32.png` / `usagi-favicon-256.png`
- 三个 HTML 文件开头的 `<meta>` 和 `<head>`
- `assets/js/site.js`

## 已经做好的交互

- 顶部导航 + 移动端折叠菜单
- `⌘ K` / `Ctrl K` 全站搜索（页面、论文、news）
- 浅色 / 深色 / 跟随系统 三档主题切换（写入 localStorage）
- 论文摘要展开
- publications 页实时筛选
- 阅读进度条
- 回到顶部
- 响应式布局
- 无外部 CDN 依赖

## 说明

- 设计参考：[ruoqu.cc](http://ruoqu.cc/)，底层版式来自 [al-folio](https://github.com/alshedivat/al-folio)。
- 所有 `target="_blank"` 的外部链接目前都指向你的 arXiv / GitHub / 项目主页；上线前可以再检查一遍。
- 第三方组件与字体许可见 `THIRD_PARTY_NOTICES.md`。
