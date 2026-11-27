# 个人成长主页

大学四年成长经历的记录网站。纯 HTML / CSS / JavaScript 实现，无需任何构建工具和框架依赖。

- 仓库地址：https://github.com/FiFer9679/selfgrowth
- 在线访问：https://fifer9679.github.io/selfgrowth/

> 在线访问需先在仓库 `Settings → Pages` 中把 Source 设为 `Deploy from a branch`、分支选 `main`、目录选 `/ (root)`，保存后约 1 分钟生效。

## 页面结构

| 页面 | 文件 | 内容 |
| --- | --- | --- |
| 首页 | `index.html` | 一句话个人介绍 + 各板块入口卡片 |
| 学习记录 | `study.html` | 时间线：学习内容、问题解决过程、尚未解决的问题（支持关键词搜索 + 按学年筛选） |
| 技能展示 | `skills.html` | 技能列表与证据（作品、图片、代码链接） |
| 项目展示 | `projects.html` | 项目简介、我的角色、遇到的困难 |
| 联系方式 | `contact.html` | 邮箱 / GitHub 链接 + 留言表单（前端校验） |

## 目录结构

```
growth-homepage/
├── index.html        # 首页
├── study.html        # 学习记录
├── skills.html       # 技能展示
├── projects.html     # 项目展示
├── contact.html      # 联系方式（表单）
├── css/style.css     # 全站样式
├── js/main.js        # 导航高亮、搜索筛选、表单校验
├── assets/           # 作品图片等素材
└── README.md         # 本文件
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
- 5 个页面通过顶部导航栏互相跳转
- 交互元素：学习记录页的搜索框 + 学年筛选按钮；联系页的留言表单（含 JS 邮箱格式与长度校验）
- 响应式布局，手机浏览器可正常浏览

## 如何替换占位内容

1. 所有带 `【…】` 或标注“占位”的文字均为示例内容，直接在对应 HTML 文件中修改。
2. 作品截图放入 `assets/` 目录，并把 `skills.html` 中的图片路径改为你的文件名。
3. 联系页的邮箱与 GitHub 链接在 `contact.html` 中替换。
4. 留言表单目前为纯前端校验演示；如需真正收集留言，需要接入后端服务（可用 Node.js / 云函数等）。

## Git 仓库说明

远程仓库：`origin` → https://github.com/FiFer9679/selfgrowth（分支 `main`）。常用操作：

```bash
git status              # 查看改动
git add .               # 暂存所有改动
git commit -m "说明"    # 提交
git log --oneline       # 查看提交历史
git push                # 推送到远程（GitHub）
```
