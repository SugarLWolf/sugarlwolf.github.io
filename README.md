# SugarLWolf · 小糖的名片

[打开网站](https://sugarlwolf.github.io/) · [许可与署名](./license.html) · [原项目 LF112/FUTI](https://github.com/LF112/FUTI)

## 版本与许可

这是 [LF112 (@futiwolf)](https://github.com/LF112) 的 FUTI 个人主页的修改版，依照 **GNU AGPL-3.0-or-later** 发布。许可全文见 [LICENSE](./LICENSE)。本程序不提供任何担保。

**2026-12-26** 改为 SugarLWolf 的静态名片。沿用原项目的夜景背景、Kanit 字体、蓝色取景框与动态文字设计，用 HTML、CSS 和原生 JavaScript 重新实现布局与动效。替换个人信息与标志，移除原角色、Live2D 和自动修改版本的工作流，增加复制链接、窄屏布局和减少动态效果支持。

## 完整源码与维护

本仓库根目录即 GitHub Pages 发布内容。可[下载完整源码](https://github.com/SugarLWolf/sugarlwolf.github.io/archive/refs/heads/main.zip)，解压后打开 `index.html`。无需构建工具、依赖安装或服务器程序。

- 在 `index.html` 编辑姓名、简介、社交链接和分享摘要，更新头像时替换 `assets/avatar.jpg`。
- `style.css` 控制样式，`card.js` 控制视差、文字动画和复制链接。复制按钮读取首页的 canonical 地址。
- 发布源为 `main` 分支根目录。若另行部署，请同步更新网页地址及指向对应版本的源码链接。

## 素材来源

- 两张背景原图来自 [FUTI](https://github.com/LF112/FUTI/tree/main/src/assets/webp)，保留原项目版权声明。
- Kanit Light、Regular 字体来自原项目，附带 [SIL Open Font License 1.1](./assets/Kanit-LICENSE.txt)。
- GitHub 图标来自 [Primer Octicons](https://github.com/primer/octicons/blob/main/icons/mark-github-24.svg)，附带 [MIT 许可](./assets/Octicons-LICENSE.txt)。
- 个人头像来自 [SugarLWolf 的 GitHub 公开主页](https://github.com/SugarLWolf)，仅作个人身份展示，原插画权利归其权利人所有。制作自己的名片时请换成自己的头像。

## 原项目许可声明

    Copyright (C) 2024  LF112 (@futiwolf)

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License as
    published by the Free Software Foundation, either version 3 of the
    License, or (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.
