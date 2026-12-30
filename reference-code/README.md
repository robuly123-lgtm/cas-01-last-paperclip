# 参考代码：CAS-01 的可审阅源码与测试台

本目录是正式游戏 `../index.html` 的源码和测试代码。它不参与游戏运行；`index.html` 本身没有任何外部文件依赖。这里的「参考代码」既指模块化实现，也指可以实际打开运行的 QA 测试页。

> 本项目为 AI 辅助创作（AI-assisted），包含 AI 生成内容（AI-generated content）。本目录的代码、测试和文档同样由 AI 协助生成与修改，由维护者审核发布。整个仓库以 MIT License 开源，见仓库根目录 `LICENSE`。

## 组装方式

要求：Windows PowerShell，从仓库根目录（包含 `index.html` 的目录）运行：

```powershell
& ([scriptblock]::Create((Get-Content reference-code\assemble.ps1 -Raw -Encoding utf8)))
```

> 通过 `scriptblock` 读取是为了让没有 BOM 的 UTF-8 脚本在 Windows PowerShell 5.1 中正确解析其中的中文和日文。

脚本会：

1. 读取 `baseline-v14.html` 的固定行段。基线是历史版本，不直接发布；
2. 填入 `terminal.css` 与当前模块：`economy.js`、`market.js`、`awards.js`、`city.js`、`garble.js`、`space.js`、`stories.js`、`storage.js`、`readings.js`、`ui.js`、`console.js`；
3. 覆写仓库根目录的 `index.html`；
4. 生成 `qa/trial.html`，它额外内嵌 `qa/test.js`、`qa/routes.js`、`qa/checks.js`，并改用 QA 存档键 `cas69.qa`。

发布时的根目录 `index.html` 与直接运行脚本的结果逐字节一致。`qa/trial.html` **不是正式游戏**，不要上传到线上站点或作为下载版分发。

## 模块分工

| 文件 | 职责 |
|---|---|
| `baseline-v14.html` | 不可变基线：原版 HTML/CSS、三语词典、启动终端、场景素材、权威基础数据 |
| `terminal.css` | CRT 荧光屏、扫描线、手机拇指操作区、弹窗、乱码与跳吓覆盖层样式 |
| `economy.js` | 初始状态、现金与库存、订单、科技主线、专利、授权、社会后果、日志与主循环 |
| `market.js` | 仅影响显示的「市场需求」波动与涨跌标记；使用独立随机序列，不改销量、报价或存档 |
| `awards.js` | 57 条数量级祝贺（10^0 至 10^56）与三语文本 |
| `city.js` | 三城区调度、民意、罢工/审查/清算、六级自主性恢复与入梦 |
| `garble.js` | 转红前的全屏绿色乱码（独立字符随机序列） |
| `space.js` | 地表、轨道、探测器、恒星、星际、废热、设备回收和 18 项宇宙工程 |
| `stories.js` | 四个正式结局、旧版结局档案文本、订单调度、广告催眠、选择处理与终局界面 |
| `storage.js` | 存档校验、版本 2 快照、旧档迁移、检查点、导入导出 |
| `readings.js` | 手机底部读数、精确数值弹窗、紧凑数字缩写与阶段入口 |
| `ui.js` | 主界面、科技树、市场与社会面板、工程面板、日志显示与渲染 |
| `console.js` | 弹窗、动作分派、确认保护、长按/滑开、键盘、音效与启动流程 |
| `qa/test.js` | 早期经营/宇宙模拟辅助函数 |
| `qa/routes.js` | `exercise(style, seed, ui)`：逐秒全路线模拟 |
| `qa/checks.js` | 结局、挫折、祝贺、手动研究、调度/广告流程、手机布局与命中测试 |

## 关键实现约定

### 物质账本

所有物质账本字段是 `BigInt`：

```text
free + ore + cargo + wire + made + sum(racks) + kernel === MAX
MAX = 10^56 + 79245183
```

- 市场销售只改变 `made` 与 `sold` 的归属，不凭空增加物质。
- 天体库存是 `free` 的分区标定，不重复计入总量。
- 到达第 10 阶段后，`kernel` 最终为 `1`，所有外部物质已转化为回形针；最后一枚由玩家确认。
- `move()` 是物理账户转移的入口；`build()` 用于把物质分配给机架。

### 存档

- 正式存档键：`cas69.v1`（`localStorage`）。
- 格式：`version: 2`；每次保存包含当前状态、检查点簿、结局档案、语言和设置。
- 旧版 v14 存档会迁移并保留备份；旧 16 个结局的文本与档案可读取，但新档案只统计 4 个正式结局。
- 检查点仅包含自身，不嵌套其他检查点；结局档案独立于回退时间线。
- 整个游戏没有网络请求；自动存档不能被正常游戏操作删除，退出和导入/导出不受限制。

### 研究、订单与催眠

- **科技必须由玩家选择**：
  - 经营阶段：科技树中的 `main{n}` 按钮调用 `research(n)`；
  - 专利：`pat{n}`；
  - 宇宙工程：`eng{n}` 按钮调用 `spaceStudy(n)`；
  - `tick()` 不自动调用 `research()` 或 `spaceStudy()`。
- **订单调度与广告催眠分离**：
  - 主线第 12 项是「跨区物流」；`merge_orders` 使零售通道 ×1.2，`split_orders` 恢复原有通道；
  - 两者都不触发入梦；
  - 广告催眠只在 `canHypnotize(s)` 为真时从科技树开放：`phase === 3 && n >= 12 && n < 14 && !deep`，且已选择广告分支第三级 `patents` 中的 3、4、5；
  - 玩家点「广告催眠」（`hypno_offer`）→ 剧情 `ad` → 点「启动广告催眠」（`hypno_yes`）后，才进入 `garble` → `takeover` → `dreamStart()`。
- **保留的跳吓**：`scareSteps`、`drawScareClip()`、`effectSound()` 与 `takeover` 段落直接取自已发布旧版，组装脚本不对其做压缩或改写。

### 广告分支索引

`eligible(i)` 与 `patents` 使用原始索引：0–8 为三个分支各三级（0–2 工业生产，3–5 广告科技，6–8 自主智能），9–10 为特殊技术。广告科技第二级（索引 4）是「欲望预售」，第三级（索引 5）是「群体共振」；`isAdSpecialized` 的等价条件在 `canHypnotize()` 中写为 `[3,4,5].every(i => x.patents.includes(i))`。

## QA 页面与运行

直接用桌面浏览器打开 `qa/trial.html`。它包含与正式版相同的游戏代码，但追加了测试函数，并使用独立的 `cas69.qa` 存档键，不会读写玩家的 `cas69.v1` 存档。测试函数的副作用：

- `exercise()` 会临时替换存档函数、静音、切换语言，并在结束时恢复 `Math.random`；它会写入 QA 存档键。
- `mobile()` 创建 `#phone` iframe，`hitTest()`、`phoneDispatchQA()`、`phoneAwardQA()` 依赖这个 iframe；先执行 `await mobile()`。
- 浏览器预览或自动化环境可能禁止 `eval`；测试页应直接通过本地文件或本地静态服务器打开。
- 自动化返回值中的 `BigInt` 需要先转为字符串。

常用入口（在 QA 页的浏览器控制台执行）：

```js
checkEndings()            // 4 个结局、11 条路线与旧档兼容
setbackQA()               // 资金/违约/罢工/停播/清算五种可恢复挫折
awardQA()                 // 57 条数量级祝贺（4 条路线、三语、重读）
manualResearchQA()        // 21 组无自动研究检查
dispatchQA()              // 订单调度与广告催眠的三语 9 组流程
await mobile()            // 建立手机 iframe 并检查基础布局
phoneDispatchQA()         // 手机乱码、转红、移交日志与按钮
phoneAwardQA()            // 684 组手机祝贺排版
await hitTest()           // 504 组手机状态与 2,793 个按键命中
```

完整路线模拟（默认 8 条路线，每种可用不同种子）：

```js
for (const style of ['new','fast','auto','deny','all','city','echo','mandate']) {
  const r = exercise(style, 4701, true);
  console.log(style, r.end, r.time, r.ops, r.err);
}
```

`exercise()` 的固定上限为 2,600 个模拟秒；正常主线在约 585–1,175 个模拟秒内到达 `done`。若返回 `{err: ..., dbg: ...}`，`dbg()` 给出阶段、资金、钢丝、库存、许可与最后动作，便于定位。

## 测试数据与限制

- 测试全部在桌面 Chromium 的本地页面及模拟手机视口中完成；没有 iPhone、安卓真机或真人盲测数据。
- `exercise()` 的时间是模拟秒，包括脚本设定好的阅读与操作停顿；不等于真人耗时。
- `qa/trial.html` 的 `document.scripts[0].textContent` 就是当前 QA 脚本；`mobile()` 会替换 QA 键为 `cas69.qaPhone` 后作为 iframe 的 `srcdoc`，需要确保其页面已加载。
- 完整实测记录见 [`../docs/TESTING.md`](../docs/TESTING.md)。

## 许可

本目录代码与文档随仓库以 MIT License 开源，详见 [`../LICENSE`](../LICENSE)。`baseline-v14.html` 为同一项目的旧版本基线与既有素材，不包含第三方论文或第三方游戏代码。
