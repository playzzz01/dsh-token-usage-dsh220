# dsh-token-usage-dsh220 · DSH 0.2.2 适配版

[![Original](https://img.shields.io/badge/original-hashdiana%2Fdsh--token--usage-181717?logo=github)](https://github.com/hashdiana/dsh-token-usage)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-0.2.2--rc.3%20~%200.3.0-blue)](https://github.com/playzzz01/LM-Glass)
[![Pairs with LM Glass](https://img.shields.io/badge/pairs%20with-LM%20Glass-a78bfa)](https://github.com/playzzz01/LM-Glass)

> 更清晰美观的会话 Token 用量条：上下文占用、输入 / 输出 / 缓存分解、吞吐与首字延迟。

> **⚠️ 这是社区插件 [`dsh-token-usage`](https://github.com/hashdiana/dsh-token-usage) 的适配移植版（ported），不是原作者发布物。**
> 上游原版面向 DSH **0.1.0** 线；本包把宿主 API 适配到 **0.2.2** 线，保留原 UI 设计与交互。
> 若上游发布了官方 0.2.2 适配版，**请优先使用上游**。

> 自绘玻璃表面 + 可调透明度/模糊，**可直接搭配 [LM Glass](https://github.com/playzzz01/LM-Glass) 等玻璃拟态主题插件使用**。

![输入框下方的 Token 用量条：上下文占用 2% · 输入 16.6K · 输出 186 · 命中率 0% · 163 tok/s · TTFT 0.8s](docs/screenshots/bar.png)

左键点开明细面板（深色主题）：

![Token 用量明细面板：上下文占用 / 构成 / 输入构成 / 速度 / 会话](docs/screenshots/panel.png)

右键随时调外观（不透明度 / 模糊度），实时生效：

![右键调节弹层：统计条外观 · 背景不透明度 · 背景模糊度 · 恢复默认](docs/screenshots/tune.png)

## 搭配 LM Glass 玻璃主题

[**LM Glass**](https://github.com/playzzz01/LM-Glass) —— DeepSeek Harness 的玻璃拟态皮肤。
两个插件**互相适配**：LM Glass 会把本插件的表面色 / 透明度 / 模糊桥接到皮肤自己的配色上
（`--dsh-token-usage-surface / -opacity / -blur`），所以换配色时这条用量条会跟着换色，
不再是一块固定的灰底。

本插件**不依赖** `--dsw-specific-sidebar-fill`（玻璃主题会把该 token 铺成透明），表面由插件自绘；
统计条与明细面板因此能在玻璃主题下保持可读的磨砂表面，且透明度、模糊度可即时调整。

![LM Glass 主题（液态玻璃）下的统计条：与主题玻璃一致，不突兀、不被透明化](docs/screenshots/lm-glass-bar.png)

![LM Glass 主题下的明细面板：面板仍是可读的磨砂表面，文字不被壁纸干扰](docs/screenshots/lm-glass-panel.png)

**推荐参数（右键面板里调）**

| 你的主题 | 建议不透明度 | 建议模糊度 |
| --- | --- | --- |
| LM Glass · 深色玻璃 / 液态玻璃 | 70–85% | 10–16px |
| LM Glass · 纯透明 | 55–70% | 8–12px |
| 不开玻璃主题（原生深色/浅色） | 78%（默认） | 14px（默认） |

调好后会写入 `localStorage['dsh-token-usage:surface']`，切主题、重启都保留。

---

## 1. 出身与许可（Attribution）

| 项 | 内容 |
| --- | --- |
| 原仓库 | <https://github.com/hashdiana/dsh-token-usage> |
| 原版本 | `0.1.0`（面向 DSH **0.1.0-rc.6** 线） |
| 原许可证 | MIT（`LICENSE` 随包保留，未改动） |
| 原作者 | hashdiana |
| 本适配版 | `dsh-token-usage-dsh220@0.2.2-ported.1`，面向 DSH **0.2.2-rc.5** 线 |
| 适配者 | 社区维护者（非原作者） |
| 关系说明 | 本包是 **fork/port**：保留原项目的 UI 设计、交互与文案，只做宿主 API 适配与外观可调改造。上游若发布官方适配版，建议优先使用上游。 |

原项目为 MIT，因此本适配版同样以 MIT 发布；`LICENSE` 为上游原件，改动见第 4 节。

## 2. 兼容性

| DSH 宿主版本 | 本插件版本 | 说明 |
| --- | --- | --- |
| `>=0.2.2-rc.3 <0.3.0` | `0.2.2-ported.1`（本包） | 实测于 **DeepSeek Harness Desktop 0.2.2-rc.5**（profile `desktop`） |
| `0.1.0-rc.6 ~ 0.1.x` | 上游 `0.1.0` | 请用上游原包 |
| `>=0.2.3-alpha.x` | 上游若跟进则优先上游 | 本包未在 0.2.3 线验证 |

`engines.dsh` 与 peer 依赖均已对齐 `0.2.2-rc.5`，版本不匹配的宿主会在**安装阶段被拒绝**，而不是运行期崩溃。

## 3. 安装

### 3.1 本地目录（推荐，插件页可视化）

1. 设置 → 插件 → **添加插件**
2. 填包目录绝对路径（需含 `package.json` 与 `lib/`）：`C:\Users\<you>\...\dsh-token-usage-dsh220`
3. 安装后 **硬刷新**（`Ctrl+Shift+R`），桌面端也可重启客户端

### 3.2 tgz

```sh
npm pack
dsh plugin --profile <profile> add ./dsh-token-usage-dsh220-0.2.2-ported.1.tgz
```

### 3.3 registry（发布到 npm 后）

```sh
dsh plugin --profile <profile> add dsh-token-usage-dsh220@0.2.2-ported.1
```

### 依赖要求

- DSH `0.2.2-rc.3` ~ `<0.3.0`
- 宿主需提供：`locale`、`slots`、`ui-conversation`（`conversation.composer.dock` 槽）、`token-meter`、`session-stats`、`session-projection`、`ui-layout`（帧级 `shell.overlay` 槽，用于外观调节弹层）
- 与主题插件（LM Glass / 其他玻璃皮肤）**无冲突**：插件只使用自己的 `--dsu-*` 表面变量与 hash 过的类名

安装后无需构建；若宿主未声明 `settings.general.item`，设置项会自动跳过。

## 4. 我为这个插件改了什么

上游 `0.1.0` 面向 DSH 0.1.x，直接装到 0.2.2 会被门禁拒绝，强装也渲染不出来。改动分五组：

### 4.1 宿主 API 适配

1. `@deepseek-ai/dsh-client-runtime/client`（0.2.2 已删除的包）→ `@deepseek-ai/cordis` 的 `Context`
2. 移除对 `session` 快照 prop 的依赖：0.2.x 的 dock 条目只给 `useProjection` + 声明的 locale 座位；删掉 0.1.x 的窗口折叠回退（`deriveStats`），读数只走四个持久化投影：`sessionStats`、`tokenUsage`、`contextPressure`、`contextBreakdown`
3. `dsh.client.inject` 重写：去掉 `dsh-client-runtime`，改为 `dsh-client-locale` / `dsh-client-ui-slots` / `dsh-client-ui-conversation`
4. peer / `engines.dsh` 对齐 `0.2.2-rc.5`

### 4.2 接管宿主自带的统计行

0.2.2 把输入框统计改成了 `@deepseek-ai/dsh-client-ui-chat` 的两个 dock 条目（`activity` order 0、`usage` order 1），上游“同 cell id `stats` + priority -1”的做法失效。本版：

5. 以 **同 id + 同 order + `priority: -1`** 接管 `activity`，换成自己的 bar
6. 同 id 同 order + 更低 priority 接管 `usage`，替换为渲染 `null` 的占位组件 → **自带统计 pill 消失**，不再叠两行
7. 隐藏宿主内联的 `ContextMeter` 圆环：注入 `div[data-composer-dock] > span[style*="--dsh-context"] { display: none !important; }`

### 4.3 外观可调（新增）

8. 新增 `surface-prefs` 共享 store：`localStorage['dsh-token-usage:surface']` → `{ opacity, blur }`，默认 `0.78 / 14px`
9. 三个 CSS 变量提升到 `:root`（帧级弹层也能解析）：`--dsh-token-usage-opacity` / `--dsh-token-usage-blur` / `--dsh-token-usage-surface`
10. **右键调节弹层**：注册进帧级 `shell.overlay`（`ui-layout` 声明、`scope: root`、渲染在 `[data-shell-overlay]`），用 bar 的 `getBoundingClientRect()` 锚定
11. **设置页入口**：`settings.general.item`（id `token-usage-surface`, order 80），与右键弹层共用同一份存储
12. **表面自绘**：chip 与面板底色从 `var(--dsw-specific-sidebar-fill)` 改为 `color-mix(in srgb, var(--dsu-surface) calc(var(--dsu-opacity) * 100%), transparent)` —— 玻璃主题把该 token 置透明时不再变全透明（这是能搭配 LM Glass 的关键）
13. 模糊声明统一为 **`-webkit-` 在前、unprefixed 在后 + `!important` + `translateZ(0)`**，避免被主题级联覆盖或被压缩器去重

### 4.4 动效与排版（新增）

14. **悬停只过渡颜色**：`background-color` / `border-color` / `color`，180ms `cubic-bezier(.4,0,.2,1)`；**不位移、不缩放、不加阴影**，鼠标悬停不会跳动
15. **弹层缓入缓出**：新增 `usePresence` hook（关闭时保留 160ms 让退场动画播放）；进场 180ms（`opacity 0→1` + `translateY 6px→0` + `scale .985→1`），退场 160ms 反向收回，退场期间 `pointer-events: none`
16. **底部/顶部渐隐条去掉 `backdrop-filter`**，只保留纯颜色渐变（高度 32→22px），不再出现“灰色毛玻璃块”
17. **统计条上移并居中对齐**：`margin: 0 auto var(--dsh-token-usage-lift, 6px)` + bar 顶部内边距 8→4px，让 chip 行在 composer dock 里垂直居中、距窗口底留出对称间隙；`--dsh-token-usage-lift` 可调

### 4.5 构建与元数据

18. 打包沿用原仓库 tsdown 闭包工厂：`window.__ModuleLoader__.load({ id: "dsh-token-usage-dsh220", factory })`，运行时只外部化 `react` / `react/jsx-runtime`（不引 `react-dom`）
19. 版本 `0.2.2-ported.1`；`files` 增加 `docs/`、`icon.svg`、README、LICENSE

### 未改动

视觉设计（chip 布局、颜色语义、面板分区）、中/英双语文案、`formatTokens` / `formatDuration` / 上下文占用与缓存命中算法、投影读取键名，均沿用上游。

## 5. 显示内容

bar（有数据才出现）：上下文占用（50%/80% 变色）、输入总量、输出、缓存命中率、解码吞吐 `tok/s`、首字延迟 `TTFT`。
明细面板：上下文占用（已用/窗口）、上下文构成（系统提示/工具/对话）、输入构成（缓存读/写/未命中/总计）、输出、缓存命中、速度（吞吐 / 首字延迟）、会话（轮次/步数/模型耗时/工具耗时）。

## 6. 已知限制

1. **chip 行的动态模糊**受宿主/主题的 backdrop root 影响：composer 子树里若祖先带 `backdrop-filter`（LM Glass 对 `[data-composer-card]` 的模糊），嵌套模糊在规范上无法取样 —— 此时 chip 保持半透明表面（透明度仍可调）。**明细面板与右键弹层位于帧级 overlay，不受此限制。**
2. 明细面板目前仍在 composer 子树内渲染（对齐/尺寸正确，但磨砂强弱接近 chip 的限制场景）。
3. 右键弹层依赖 `ui-layout` 提供的 `shell.overlay`；缺失时弹层不出现，其余功能不受影响。
4. 轮次/步数/耗时区依赖 `@deepseek-ai/dsh-session-stats`；未挂载时该区不显示，其他 chip 正常。

## 7. 从源码构建

```sh
pnpm install
pnpm run build     # tsc -b + tsdown → lib/index.js（Node 半边）+ lib/client.js（浏览器闭包工厂）
```

`lib/` 已随包提交；插件管理器对本地目录只做 link、不构建，所以直接装目录时务必确认 `lib/` 存在。

## 8. 变更记录

- `0.2.2-ported.1`（2026-12-03）
  - DSH 0.2.2-rc.5 适配（上下文类型、投影读取、inject、peer/engines）
  - 接管 `activity` / `usage` 统计 pill，隐藏宿主 `ContextMeter`
  - 新增右键调节弹层（帧级 `shell.overlay`）、设置项、CSS 变量；表面自绘化，兼容 LM Glass 等玻璃主题
  - 动效：悬停纯颜色缓动（不跳动）、弹层缓入缓出、渐隐条去模糊
  - 排版：统计条上移居中（`--dsh-token-usage-lift` 可调）

## 9. 致谢

- 原作者 **hashdiana** 与 [dsh-token-usage](https://github.com/hashdiana/dsh-token-usage)：UI 设计与数据口径全部来自上游。
- **LM Glass** 玻璃拟态主题：本包的截图与兼容性说明基于它的深色玻璃 / 液态玻璃 / 纯透明三套主题实测。
- DeepSeek Harness 提供插件机制与投影接口。

---

MIT License。再分发请保留上游 `LICENSE` 与本 README 的出处说明。
