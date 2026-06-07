# My Game and Anime Library

这是一个用 HTML、CSS 和 TypeScript 制作的游戏 / 动漫收藏库。

项目的目标不是做复杂产品，而是通过一个真实兴趣相关的小工具，练习前端基础项目中的数据管理、DOM 渲染、筛选、搜索和本地保存。

## 项目功能

- 添加游戏或动漫作品
- 记录作品名称、年份、类型、分类和状态
- 显示作品列表
- 删除作品
- 使用 `localStorage` 保存数据，刷新页面后数据仍然保留
- 按全部 / 游戏 / 动漫筛选
- 搜索作品名称、类型、分类和状态
- 支持中文显示，例如 `game` 显示为“游戏”
- 搜索没有结果时显示空结果提示
- 简单的响应式布局，小屏幕下列表变为单列

## 技术栈

- HTML
- CSS
- TypeScript
- DOM
- localStorage
- JSON

## 项目结构

```text
animeAndGame/
├── index.html   # 页面结构
├── style.css    # 页面样式
├── main.ts      # TypeScript 源码
├── main.js      # 编译后的 JavaScript
└── README.md
```

## 运行方式

使用浏览器或 VS Code Live Server 打开 `index.html`。

如果修改了 `main.ts`，需要重新编译：

```bash
npx.cmd tsc main.ts --target ES2016 --lib DOM,ES2016
```

页面加载的是 `main.js`，所以主要逻辑写在 `main.ts` 里，编译后生成 `main.js`。

## 我练习到的内容

这个项目主要练习了：

- 使用 `interface` 描述数据结构
- 使用数组保存作品数据
- 从表单读取用户输入
- 把输入内容创建成对象并加入数组
- 根据数组重新渲染页面
- 使用 `data-index` 和事件委托删除作品
- 在筛选列表中删除作品时，找到作品在原始数组里的真实下标
- 使用 `localStorage`、`JSON.stringify()` 和 `JSON.parse()` 保存和读取数据
- 写函数把内部 value 转换成中文显示文字
- 使用 `includes()` 实现搜索
- 使用 CSS Grid 实现两列卡片布局
- 使用媒体查询做简单响应式布局

## 当前版本说明

当前版本是一个基础可用版，已经可以用来记录真实的游戏和动漫条目。

之后可以继续添加：

- 状态筛选
- 编辑作品
- 多选标签
- 评分和备注
- 封面图片
- 更完整的移动端样式
- React + TypeScript 重写版本

## 学习记录

这是我在完成个人导航网站和 Todo List 之后，尝试更独立完成的前端小项目。

相比之前的练习，这个项目更接近真实使用场景：不仅要把数据显示出来，还要考虑新增、删除、筛选、搜索、本地保存和页面样式之间的关系。
