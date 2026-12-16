# Furry Circle · 兽圈动态

> 本项目由**一句简短 prompt** 生成，模型为 **DeepSeek V4.1 Flash 1214**，用于测试模型能力。

一个还原中文兽圈社区「最新动态」移动端页面的高保真前端练习，使用 **SolidJS 1.x + @solidjs/router + Tailwind CSS v4** 构建，并重做了更现代的暖奶油 / 陶土色视觉。所有内容与图片均为本地 mock 数据，离线可用。

## 运行

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 类型检查 + 生产构建
npm run preview  # 预览 dist
```

## 页面

| 路由 | 内容 |
| --- | --- |
| `/` | 最新动态：节日彩蛋横幅、筛选、热门兽聚横滑、打卡高亮、动态流、新朋友 |
| `/events` | 兽聚列表，按城市筛选 |
| `/event/:id` | 兽聚详情：报名人数、打卡墙、打卡 / 取消打卡 |
| `/friends` | 新朋友推荐，全部关注 / 同城 / 已关注筛选 |
| `/calendar` | 星历：卡面、月历、12/25 圣诞彩蛋、当月安排 |
| `/me`、`/u/:id` | 个人名片：收藏、打卡、动态三个标签页 |
| `*` | 404 |

## 交互

- 动态筛选（全部 / 仅看收藏 / 作品上新 / 开单·摊位 / 兽聚打卡）
- 收藏、关注、兽聚打卡与取消打卡，全部写入 `localStorage`
- 图片灯箱（键盘 ← → / Esc）、搜索浮层、更多菜单、Toast
- 刷新动态、关闭节日横幅 / 底部推荐卡（状态持久化）
- 响应式：移动端优先（最大 480px），桌面端居中并带环境装饰

## 目录

```
src/
  components/   顶栏、卡片、底部导航、浮层等
  lib/          mock 数据（data.ts）与全局状态（store.tsx）
  routes/       各页面
public/art/     本地手绘 SVG 卡面素材
```

头像为程序化 SVG（`components/Avatar.tsx`），图标来自 `lucide-solid`，爪子标识直接使用 Lucide 的 `PawPrint`，未额外手绘。
