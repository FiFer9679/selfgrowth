# 个人成长主页

大学四年成长经历的记录网站。纯 HTML / CSS / JavaScript 实现，无需任何构建工具和框架依赖。

- 仓库地址：https://github.com/FiFer9679/selfgrowth
- 在线访问：https://fifer9679.github.io/selfgrowth/

## 项目说明

见 [项目说明.md](项目说明.md)。首页截图：

![首页截图](assets/screenshot-home.png)

## 页面结构

| 页面 | 文件 | 内容 |
| --- | --- | --- |
| 首页（关于我） | `index.html` | 一句话个人介绍、学校/专业/年级、当前关注方向、各板块入口卡片 |
| 学习记录 | `study.html` | 2 条真实学习记录：CAD 专业作图入门（2026.01–2026.02）、具身智能基础学习与实训（2026.07–2026.09），每条含学习内容、遇到的问题、解决过程、尚未解决；支持关键词搜索 + 类别筛选 |
| 技能展示 | `skills.html` | 具身智能模拟（基础操作与解读，证据：实训结营证书）、CAD 专业作图（学习中，证据：学习记录） |
| 项目展示 | `projects.html` | 土木具身智能的前沿应用研究：项目简介、我的角色、遇到的困难与解决方式 |
| 联系方式 | `contact.html` | 邮箱 / GitHub 链接 + 留言表单（前端校验） |

## 目录结构

```
growth-homepage/
├── index.html            # 首页（关于我）
├── study.html            # 学习记录
├── skills.html           # 技能展示
├── projects.html         # 项目展示
├── contact.html          # 联系方式（表单）
├── css/style.css         # 全站样式
├── js/main.js            # 导航高亮、搜索筛选、表单校验
├── assets/               # 首页截图等素材
├── 项目说明.md            # 100–200 字项目说明
└── README.md             # 本文件
```

## 运行方式

**方式一（最简单）：** 直接用浏览器打开 `index.html` 即可，双击文件或右键“打开方式 → 浏览器”。

**方式二（本地服务器，推荐）：** 在项目目录执行任一命令，然后在浏览器访问 `http://localhost:8000`：

```bash
# Python
python -m http.server 8000

# Node.js（若安装了 npx）
npx serve -p 8000
```

## 技术要点

- 原生 JavaScript，无任何第三方库和构建依赖（`js/main.js`）
- 5 个页面通过顶部导航栏互相跳转，导航项会按当前页面自动高亮
- 交互元素：学习记录页的关键词搜索框 + 类别筛选按钮并实时显示记录条数；联系页的留言表单（JS 校验称呼长度、邮箱格式、留言字数）
- 响应式布局，手机浏览器可正常浏览

## 持续更新

1. 学习记录：在 `study.html` 的 `#study-list` 中按现有 `<article class="study-item" data-cat="…">` 结构追加新条目即可，搜索与筛选会自动生效。
2. 技能证据：把证书照片保存为 `assets/cert-embodied-ai.jpg` 后，将 `skills.html` 中的 `.evidence-placeholder` 替换为 `<img class="evidence-img" src="assets/cert-embodied-ai.jpg" alt="实训结营证书">`。
3. 首页内容：`index.html` 顶部的姓名、一句话介绍与“关于我”四格信息可直接修改。
4. 每次更新后重新截图替换 `assets/screenshot-home.png`，并同步更新 `项目说明.md` 里的更新计划。

## 隐私说明

页面只公开昵称、学校范围（武汉某高校）、专业、年级、可公开的联系方式与学习/项目内容；不包含手机号、家庭住址、学号、身份证号等个人信息。

## Git 仓库说明

远程仓库：`origin` → https://github.com/FiFer9679/selfgrowth（分支 `main`）。常用操作：

```bash
git status              # 查看改动
git add .               # 暂存所有改动
git commit -m "说明"    # 提交
git log --oneline       # 查看提交历史
git push                # 推送到远程（GitHub Pages 约 1 分钟后自动更新）
```
