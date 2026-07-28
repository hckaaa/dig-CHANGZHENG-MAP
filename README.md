# 青年版长征精神学习路线

> 从青春出发，沿着信仰的足迹，在山河之间读懂长征精神。

一个参考 ArcGIS StoryMaps 叙事体验的数字地图网站，面向高校青年、青年党员和青年团员，用于主题活动、比赛展示和线上自主学习。项目通过地图、路线动画、滚动叙事和城市详情章节，串联青岛、济南、瑞金、遵义、会宁五座城市。

**重要说明**：本项目定义为"新时代青年长征精神学习路线"。青岛、济南并非中央红军传统长征主路线节点，而是山东青年的现实出发点与红色学习序章；瑞金、遵义、会宁对应长征历史叙事中的出发、转折与会师。五座城市不构成真实发生过的同一条长征行军路线。

## 技术栈

- React 19 + TypeScript + Vite
- Tailwind CSS v4（`@tailwindcss/vite` 插件，主题色以 CSS 变量定义）
- Apache ECharts（模块化引入 `echarts/core` + geo/lines/effectScatter）+ echarts-for-react
- Framer Motion（动画）
- React Router（路由）
- Lucide React（图标）
- localStorage（本地保存学习进度，无后端、无数据库、无需登录、无需任何 API Key）

## 快速开始

```bash
npm install
npm run dev
```

打开终端提示的本地地址（默认 `http://localhost:5173`）即可访问。

### 构建

```bash
npm run build
```

产物输出到 `dist/`，构建过程包含 TypeScript 类型检查（`tsc -b`）。

### 预览构建产物

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 目录结构

```
src/
  components/
    common/     通用组件：加载态、错误边界、来源列表、内容待审核徽标、重置进度弹窗
    layout/     Header、Footer
    map/        ChinaRouteMap（ECharts 地图）、MapFallback（SVG 降级地图）、MapLegend
    story/      首页 Hero、五城路线概览、StoryMaps 布局与章节卡片
    city/       城市抽屉、城市详情页各分区组件
    progress/   学习进度条、模式切换
  data/
    project.ts  项目文案、SEO 描述、章节列表
    cities.ts   五城完整内容数据（坐标、关键词、历史事件、旧址、青年故事等）
    routes.ts   路线分段数据
  hooks/        useLocalStorage、useLearningProgress、useStoryIntersection、
                useReducedMotion、useResponsiveLayout、useMapFocus、useChinaMapRegistration
  pages/        HomePage、MapPage、CityPage、NotFoundPage
  types/        全部 TypeScript 类型定义
  utils/        地图状态颜色、SVG 投影计算、ECharts 模块注册
public/
  maps/china.json   本地中国省级 GeoJSON（ECharts 编码格式，无需在线加载）
```

## 修改内容与数据

- **城市文案、坐标、精神关键词、历史事件、纪念馆、青年故事**：全部集中在 `src/data/cities.ts`，按 `CityChapter` 类型组织，修改后自动反映到地图、抽屉、故事卡片和城市详情页。
- **项目标题、副标题、五城路线定位说明、SEO 描述**：`src/data/project.ts`。
- **路线分段（青年学习集结线 / 长征精神追寻线）**：`src/data/cities.ts` 中的 `routeSegments`。

所有历史事件、人物、纪念馆条目均标注"内容待审核"徽标，并带有 `sources` 来源字段（当前为占位文案"资料来源待补充，请以上线前审核结果为准"）。**正式发布前必须由相关专业人员依据权威资料完成核验**，并替换 `pendingReview` 与来源字段。

### 革命旧址/纪念馆图片

`src/data/cities.ts` 中每个 `HeritageSite` 的 `image` 字段引用的是维基共享资源（Wikimedia Commons）上的公开、稳定直链图片（`upload.wikimedia.org`），无需 API Key，遵循项目"不使用需要密钥的第三方图片接口"的要求。地点名称也已替换为可在维基百科/维基共享资源上查证的真实旧址、纪念馆名称。

**仍需注意**：
- 图片与地点关联关系仅基于维基公开资料整理，具体地址、开放信息、展陈内容仍标注"内容待审核"，正式上线前需专业人员核实。
- 若图片资源在维基共享资源被移除或链接失效，`HeritageSiteGrid` 组件会自动降级为图标占位（`MapPin`），不会导致破图。
- 济南章节的两处场馆（济南解放阁、济南革命烈士陵园）对应的是解放战争时期历史，与"济南早期革命活动"的年代背景不完全一致，文案中已注明，正式使用前应核实是否需要替换为更贴合年代的地点。

## 地图数据

- 地图数据文件：`public/maps/china.json`（省级行政区 GeoJSON，ECharts 标准编码格式，ISC 协议、无需任何 API Key，构建时随静态资源一起打包，不依赖任何在线跨域请求）。
- 若需要替换为更高精度或包含市级边界的地图，只需将新的 GeoJSON 文件放到 `public/maps/china.json`（保持文件名，或同时更新 `src/hooks/useChinaMapRegistration.ts` 中的 fetch 路径）。
- 若地图数据加载失败（文件缺失、解析异常等），页面会自动降级为 `src/components/map/MapFallback.tsx` 提供的 SVG 简化地图，并保留文字版路线列表，不会出现白屏。

## 学习进度与本地存储

- 存储 key：`youth-long-march-route-progress`（见 `src/data/project.ts` 中 `PROJECT_INFO.storageKey`）。
- 保存内容：当前模式（学习模式 / 自由探索）、已解锁城市、已完成城市、最近访问城市、是否已看过引导。
- `src/hooks/useLearningProgress.ts` 对读取到的数据做了防御性处理：数据不存在、JSON 解析失败、字段类型异常、版本不匹配时均回退到安全的默认状态，不会导致页面崩溃。
- 地图页顶部提供"重置学习进度"按钮，点击后需二次确认才会清空进度。

## 无障碍与响应式

- 城市抽屉/底部弹窗具备完整的焦点管理（打开时聚焦、Tab 循环、Escape 关闭、关闭后焦点归还触发元素），并使用 `role="dialog"` / `aria-modal` / `aria-labelledby`。
- 地图旁提供"文字版路线列表"（`<details>` 折叠区），作为地图的文字替代方案。
- 全站遵循 `prefers-reduced-motion`：地图飞行动画、移动光点、入场动画在用户开启"减少动态效果"时会关闭或大幅简化。
- 断点覆盖桌面（1440×900、1920×1080，最低 1024px）与移动端（375×812、390×844、430×932），移动端地图使用 sticky 定位（38vh～48vh），不会锁死页面纵向滚动；抽屉在移动端改为底部弹出。

## 部署

项目为纯静态前端应用，`npm run build` 后的 `dist/` 目录可直接部署到任意静态托管服务，例如：

- **Vercel / Netlify**：直接导入仓库，构建命令 `npm run build`，输出目录 `dist`。
- **GitHub Pages**：`npm run build` 后将 `dist/` 内容推送到 `gh-pages` 分支；如部署在子路径下，需在 `vite.config.ts` 中设置 `base: '/仓库名/'`。
- **任意静态文件服务器 / Nginx**：将 `dist/` 目录内容上传至服务器，配置 SPA fallback（所有未匹配路径回退到 `index.html`），以保证 `/city/:cityId` 等路由刷新后仍可正常访问。

## 正式上线前需要人工审核的内容

1. `src/data/cities.ts` 中所有历史事件（`events`）、革命旧址/纪念馆（`sites`）、青年人物/行动倡议（`youthStory`）的具体名称、时间、地点、简介，均为结构化示例内容，标记了"内容待审核"，需依据权威党史与地方志资料核实后替换。
2. 所有 `sources` 字段需替换为可核实的真实来源（机构名称、链接、访问日期）。
3. 页面底部内容声明已固定展示，正式上线前应与内容审核结果保持一致更新。
4. 若替换地图 GeoJSON 或城市坐标，需重新核对五城路线的地理准确性与标签重叠情况。
