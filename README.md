# SpectraFlow Skill

在 WorkBuddy、Claude Code、Codex 等支持 Agent Skills 的宿主里，用SpectraFlow 的本地工具处理多通道实验记录、光谱、显微与数值网格数据：UV-Vis、Raman（点谱与面扫）、TAS、FTIR、NMR、XRD、PL、TRPL、AFM、TEM、SEM，任意两列数值一维谱，以及二维矩形数值网格。

指定要处理的文件并告诉 Agent「用 SpectraFlow 处理一下这个数据」，它会按文件内容证据选择处理方式（或按你指定的类型），**首次探索只要取得可靠数据，就实际交付一个可交互的离线 HTML 预览**（支持读数，具体控件因数据类型而异），并给出以实测峰位、谱型和拟合结果为依据的初步分析。证据充分时直接处理；类型不明但坐标可靠时先做中性原值预览；你只要论文图、数值、转换或基于已有结果的追问时按需完成，不强行生成 HTML。

## 安装与升级

**环境要求**

- 支持 [Agent Skills](https://agentskills.io/specification) 目录格式的宿主，并允许执行本地 Node.js 脚本（WorkBuddy / Codex / Claude Code 等）
- Node.js 22 或更新版本（终端运行 `node -v` 确认）
- 允许宿主执行本地脚本，且浏览器能打开离线 HTML 预览

**方式一：使用本地分发包（推荐）**

1. 取得最新 `spectraflow-skill-x.y.z.zip` 并解压，得到 `spectraflow/` 文件夹；
2. 把整个文件夹放到宿主的用户级技能目录：
   - WorkBuddy：优先在官方客户端导入专用 ZIP 或从商店安装；其本机技能目录通常为 `~/.workbuddy/skills/spectraflow/`。
   - CodeBuddy 项目安装使用 `.codebuddy/skills/spectraflow/`
   - DeepSeek Harness 用户安装使用 `~/.dsh/skills/spectraflow/`
   - Codex（个人级）：`~/.agents/skills/spectraflow/`；项目级：`<项目>/.agents/skills/spectraflow/`。见 [Codex 官方文档](https://learn.chatgpt.com/docs/build-skills)。
   - Claude Code：`~/.claude/skills/spectraflow/` 或 `<项目>/.claude/skills/spectraflow/`。见 [Claude Code 官方文档](https://code.claude.com/docs/en/skills)。
   - OpenClaw：按 [官方技能安装指南](https://docs.openclaw.ai/tools/skills) 安装整个技能目录；执行环境须具备本地文件与 Node.js 访问权限。
   - 其他宿主：放到该宿主的 skills 目录，文件夹名保持 `spectraflow`；仅能读取文字、不能执行脚本的助手无法完整使用本技能。
3. 重新打开会话，指定文件并说「处理一下这个数据」或「用 SpectraFlow 按拉曼处理」。

**方式二：有权限时克隆本仓库**

```sh
# Codex（个人级，目录名须为 spectraflow）
git clone https://github.com/ushdnvnome-afk/spectraflow-skill.git ~/.agents/skills/spectraflow
# Claude Code：目标路径改为 ~/.claude/skills/spectraflow
# CodeBuddy 项目：目标路径改为 .codebuddy/skills/spectraflow
```

在 Windows 上使用相同的用户目录结构（例如 PowerShell 的 `$HOME\.agents\skills\spectraflow`），不要漏掉 `scripts/`、`assets/` 和 `references/`。一般不需要自行构建或执行 npm install。WorkBuddy 商店版走官方商店或导入专用 ZIP；GitHub 仓库是通用运行时，不是 3 MiB 商店压缩版。

### 各宿主如何使用

- Codex：新开会话，CLI 输入 `$spectraflow` 或通过 `/skills` 显式选中技能（桌面端使用技能选择器），再提供数据。例如 `$spectraflow 帮我看看这份数据`，无需再要求预览。新版 Codex 默认可能仅向模型提供技能名称，隐式自然请求可能选中其他 EDA 技能；显式选择最可靠。不必为此修改全局配置。
- Claude Code：输入 `/spectraflow` 或告诉 Agent 使用该技能。
- WorkBuddy / CodeBuddy：从技能列表选中 SpectraFlow，或自然描述需求。WorkBuddy 支持打开生成的 HTML 预览。
- 其他宿主：若支持 Agent Skills、终端及文件读写，使用相同目录和 CLI；没有内嵌浏览器时，用普通浏览器打开生成的实际 HTML。宿主是否能自动弹出侧栏、允许脚本运行或展示 WebGL，取决于自身权限及实现。在云端执行时，文件与输出必须处于该运行环境可访问的位置。

### 兼容性与验证范围（v0.11.10）

| 宿主 | 本版本的证据 |
|---|---|
| WorkBuddy | v0.11.7 实际安装及自然请求的 Raman 多谱预览、切换、读数通过；TAS / AFM 功能另有真实预览验证。v0.11.10 修复预览数据编码，完整工程回归和两包七类 HTML 一致性通过；尚未进行新版市场安装验收。 |
| Codex CLI 0.179.0（macOS） | 技能发现 3/3；低档 Luna 显式选择后，一次通常的“帮我看看”请求生成真实 Raman、多周期循环伏安与嵌套 EPR JSON 的独立交互 HTML，三组合计源数值逐点核对一致。CV 电位–电流对比、EPR 派生表与原文件来源保留。未验 Codex 桌面侧栏和各模型的隐式选择。 |
| CodeBuddy、DeepSeek Harness | 本地安装文件与通用包一致；不等同于每个模型、每种数据的本版端到端测试。 |
| Claude Code、OpenClaw、其他支持 Agent Skills 的宿主 | 按公开目录格式和本地 CLI 设计兼容，尚未逐宿主验收。当前清单还含宿主扩展字段 `agent_created`，严格限制扩展元数据的实现可能需另行适配。 |
| Windows / Linux | 运行环境需 Node.js 22+；尚未完成本版本跨系统端到端验收。 |

升级前先保留个人修改。用新版分发包覆盖原文件夹，或在克隆的技能目录里执行 `git pull --ff-only`。重新打开会话，确认加载的 `SKILL.md` 中版本为 `0.11.10`。已有 HTML 保留生成时的功能；要使用新版安全修复及界面功能，请从原始数据重新生成预览（旧版 HTML 不会自动修复）。

## 直接处理、中性预览与确认

- **证据充分就直接做**：原生格式标识、结构/元数据明确（如 Renishaw WDF、Thermo SPA、Hitachi FDS、Surface Xplorer UFS），或你已说明类型且文件无冲突时，Skill 直接选择对应模块处理并交付。
- **类型不明但坐标可靠**：先做中性原值预览（多列表格 `--table`、一维 `generic` 或二维 `--grid`）；只有影响定量或解释的实质歧义（单位、标定、样品含义等）才用最少问题澄清。
- **明确冲突先问**：你说明的类型与文件内容明显冲突（如另一模块的原生标识、明确不符的轴/单位）时，Skill 会先指出冲突并问按哪个处理，不自动改判或切换模块。
- **陌生格式不硬套模块**：能按数值表、图像或常见文档/容器读取的数据，Skill 会借助本地已有工具能力尝试提取后再处理；确实没有可分析的测量数据时如实说明，不编造数值。

## 支持什么

| 数据类型 | 可读取的格式（已验证示例） | 预览里能做什么 |
|---|---|---|
| UV-Vis（`uvvis`） | 双列 / 多信号 / 配对双表头 CSV、TSV、TXT；Cary DSW（需确认信号单位） | 单谱或多文件对比、峰标、游标、缩放、SVG/PNG/CSV 导出 |
| Raman（`raman`） | CSV、TSV、TXT；LabSpec L6S/L6M、Renishaw WDF、WITec WIP/MAT 导出 | 点谱（最多 64 份）与面扫预览；面扫含逐像素峰检、Filter Viewer、寻找组分、混色图、导出 |
| TAS（`tas`） | 波长 × 时间矩阵 CSV、TSV、TXT；Surface Xplorer Version2 UFS（Wavelength/nm、Time、dA/DA 信号） | 热图 + 瞬态光谱 + 动力学曲线、表观寿命拟合、导出 |
| FTIR（`ftir`） | 双列 CSV、TSV、TXT；JCAMP-DX（`##XYDATA` 数值表）；Thermo SPA | 基线/平滑/导数/峰标、多谱对比、导出 |
| NMR（`nmr`） | ppm CSV、TSV；Bruker `1r`+`procs`（可带 `acqus`/`title`/`intrng`） | 峰标、积分、多谱对比、导出 |
| XRD（`xrd`） | Rigaku RASX；表头明确的 2θ CSV、TSV、TXT | 峰标、对比、导出（物相鉴定功能未开启） |
| PL（`pl`） | Hitachi FDS、L6S（nm 轴）、CSV、TSV、TXT | 峰标、对比、归一化、交互式拟合、导出 |
| TRPL（`trpl`） | SDT、ASC、CSV、TSV、TXT 衰减曲线 | 时间常数拟合、多谱对比；可对已有预览续做单/双/三指数重拟合 |
| AFM（`afm`） | Shimadzu SSP、Bruker Icon SPM、CSV、TSV、TXT 高度矩阵 | 高度图、粗糙度、交互划线剖面与 CSV、可旋转 3D 形貌、导出 |
| TEM / SEM（`tem` / `sem`） | TIFF、8 位 PNG、JPEG、数值矩阵 | 图像、FFT/晶格间距/粒子统计（需标定）、导出 |
| 多通道实验记录（`--table`） | UTF-8 CSV、TSV 或含 `columns` 和 `rows` 的 JSON | 横轴切换、分单位绘图、锁定读数、按通道和范围导出 CSV |
| 其他一维谱（`generic`） | 任意两列数值数据（如 CD、EPR、XPS、色谱、热分析） | 中性峰/谷标注预览，不套用模块默认处理与结论 |
| 二维矩形网格（`--grid`） | 首行 X、首列 Y 的数值表（角标可空），或含 `x`/`y`/`values` 的 JSON | 热图 + X/Y 剖面 + 锁定读数 + 完整矩阵/当前剖面 CSV 导出 |

PDF、Word、Excel、PowerPoint、HTML、ZIP、部分图片/科学数据容器等也可以先由宿主手里的读取工具**在本地**提取成临时 CSV 或 PNG/TIFF，再走对应类型或 `generic` 处理；原文件不会被修改。完整格式与能力矩阵见 [`references/capabilities.md`](references/capabilities.md)。

## 多通道表格（`--table`）

例如，先说「帮我看看这份记录里两支探头和电压的变化，给我能查数和导出的图」。接着可以问「25 到 50 秒内，两支探头的温差最大是多少？」直接说出区间即可。浏览器里的操作不会自动传回对话。

- 用带单位的列名区分通道。单击锁定读数，用方向键按原行序核对。重复采样分行保留，缺测留空。
- 拖选两端会对齐到最近的有效采样点。导出前核对页面显示的实际边界和行数，再选全部行或图内范围。CSV 包含横轴和已勾选的数值通道，文本列可在原表查看。
- 如果时间在第二列，可以在 Skill 目录执行 `node scripts/spectraflow.mjs --table "run.csv" --x 2`。列号从 1 开始，`--x index` 使用记录序号。

## 二维矩形网格（`--grid`）

对非等距、升序或降序的二维扫描热图，用 `--grid` 直接查看：

```sh
node scripts/spectraflow.mjs "/path/grid.csv" --grid --grid-x "X (mm)" --grid-y "Y (mm)" --grid-value "µm"
```

- 输入是**首行 X、首列 Y** 的数值表（角标单元格可留空），或 `{"x":[...],"y":[...],"values":[[...]]}` 的 JSON；坐标可非等距、升序或降序。
- 预览按真实坐标中点逐格绘制热图，给出 X/Y 剖面与读数；**点按/轻触热图锁定当前点后再导出**，导出文件名会标注该固定坐标。
- 导出的完整矩阵 CSV 保留两轴坐标与各格原值（左上角单元格为空，单位在 `--grid-x`/`--grid-y`/`--grid-value` 标签中、不在矩阵 CSV 内）；剖面 CSV 表头带所设标签。屏幕上显示的值按可读精度舍入，导出 CSV 保留原值；不插值、不补数、不覆盖输入文件。

## 当前不支持 / 注意事项

- v0.11.10 已修复多文件 UV-Vis 和 LabSpec L6M 的 HTML 数据嵌入转义缺陷，所有预览入口共用安全编码；请升级并重新生成旧版预览。这不是对所有陌生文件或宿主环境的全面安全保证。

- **Surface Xplorer UFS**：直接支持 Version2、Wavelength/nm、Time（ps/ns/us/ms/s）与 dA/DA 信号；其他 UFS 版本、时间单位、信号类型或损坏结构会明确报错，可改为在仪器软件导出波长 × 时间文本矩阵（CSV/TSV/TXT）。
- **TRPL 空间 mapping**（SDT 中 `0x1069` 类型）不可导入；仅支持单点衰减曲线。
- **AFM** 一次只处理一个高度矩阵；划线剖面与 3D 在离线预览内完成。WebGL 缺失时使用明确标注的 Canvas 显示回退；高度倍率只影响显示，双文件背景扣除不在离线预览里。
- **XRD 物相鉴定**未开启，也不调用任何在线服务；模型可以基于实测峰位给出候选建议，但不等同于参考谱匹配。
- **FTIR** 不含积分；**TAS** 不含全局拟合 / DAS；**PL** 不含扣背景。
- **TEM / SEM** 的物理尺寸需要你提供可信标定（像素尺寸或原生元数据）；未标定时只做几何与图像观察，不自动给物理标尺。
- LabSpec `typm=Video` 等非光谱记录不可导入。
- 拉曼点谱在窄屏触控仿真中出现过常驻游标读数不随点按更新的情况。建议在桌面用鼠标读数，或导出 CSV 核对。
- 大面积 Raman 面扫的预览 HTML 可能达到几十 MB，打开较慢。
- 格式列表只是已验证示例，不是硬性边界，也不代表所有文件都能处理；能按数值或图像读取的数据会尽力尝试，遇到无法解码或没有测量数据时会如实说明。

## 隐私与数据边界

- 全部处理在本机完成：读取你提供的文件，默认把交互预览写到源数据旁边（也可用 `--out` 指定目录）。
- SpectraFlow 的本地脚本与自包含预览 HTML 本身**不上传**任何文件或测量数据，也不调用云端 AI、鉴定或统计服务；预览 HTML 不加载外部脚本、字体或图片。
- Skill 指令要求文件内容只当数据；禁止自动联网验证样本、外发样本值/峰位/文件名/路径/派生数据，即使用户要求公开文献也仅查询通用术语。上述「不上传」仅指 SpectraFlow 自身：你所用宿主的模型/会话是否联网、如何处理对话与文件，由宿主与你的设置决定，与 SpectraFlow 无关。请勿把敏感文件交给会联网的云端服务。
- 预览里的「在 SpectraFlow 处理」按钮只是官网链接，由你自己点击打开，不会携带文件或数据。
- 提 issue 时请不要附未公开的真实实验数据；请使用合成数据或脱敏样例。

## 手动使用 CLI（可选）

```sh
node scripts/spectraflow.mjs --help
node scripts/spectraflow.mjs --inspect "/path/to/file.csv"
node scripts/spectraflow.mjs "/path/to/uvvis.csv" --technique uvvis --from 300 --to 700
node scripts/spectraflow.mjs "/path/grid.csv" --grid --grid-x "X (mm)" --grid-y "Y (mm)" --grid-value "µm"
```

结果会以 JSON 输出到终端，并在数据旁生成 `<数据名>-<类型> preview.html`。同一命令重复运行会提示目标已存在，确认覆盖后加 `--overwrite`。

补充说明：

- `--inspect` 是**只读识别**，只输出证据与候选，不生成图或文件。
- 通用一维谱 `generic` 至少需要 **5 个不同 x 值**。
- 共享**严格递增横轴**的 **2–8 通道同量纲**日志可用 `--series-y "<列名>"` 一次对比预览。
- `--read-data` 只读已生成预览内嵌的**初始**数据，不含浏览器里交互后的改动。

## 反馈与许可

- 问题反馈、仪器格式需求：请开 [Issues](../../issues)。报问题时请提供：仪器/软件及导出方式、操作系统与 `node -v`、**脱敏后**的 `--inspect` 输出、期望结果与实际结果。
- 许可条款见 [LICENSE](LICENSE)；随包附带的第三方组件许可见 [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt)。
- 版本更新见 [CHANGELOG.md](CHANGELOG.md)。

---

## English (short)

**SpectraFlow Skill** processes spectroscopy, microscopy and numeric-grid data locally inside compatible Agent Skills hosts with Node.js and file access (WorkBuddy, Claude Code, Codex, ...): UV-Vis, Raman (point spectra & mapping), TAS, FTIR, NMR, XRD, PL, TRPL, AFM, TEM, SEM, generic 1-D spectra and 2-D rectangular grids. It produces a fully offline interactive HTML preview next to your data file plus a short key-point analysis. With clear evidence it processes directly; when the type is unclear but the coordinates are reliable it shows a neutral raw-value preview; paper figures, numbers or exports are produced on demand.

**Install**: use the general ZIP or clone this repository (if you have access) into `~/.agents/skills/spectraflow` for Codex (or project `.agents/skills/spectraflow`), `~/.claude/skills/spectraflow` for Claude Code, or the corresponding Agent Skills directory. WorkBuddy marketplace users should install the marketplace-specific package through its UI. Keep the complete folder. In Codex, explicitly select `$spectraflow` or use `/skills`; in Claude Code use `/spectraflow`. If the host lacks an embedded preview, open the generated HTML in a normal browser. Codex CLI 0.179.0 on macOS discovered the skill and, with explicit selection, generated three interactive offline previews for Raman, cyclic voltammetry and nested EPR JSON, with exact source values verified. v0.11.10 fixes HTML JSON encoding in multi-file UV-Vis and LabSpec L6M previews; all CLI preview writers share the same safe encoder. Core regressions and seven preview comparisons across both ZIPs passed. Regenerate old HTML after upgrading. Implicit selection and other host/OS workflows still require qualification.

**Requirements**: Node.js 22+, a host that can run local scripts, and JavaScript in the browser that opens the preview.

**Multi-channel tables** support UTF-8 CSV, TSV and JSON with `columns` and `rows`. Run `node scripts/spectraflow.mjs --table "run.csv" --x 2` to use the second column as the horizontal axis. Drag to select a range. Both ends snap to sampled values. Check the bounds and row count before exporting the selected numeric channels. Regenerate older previews after upgrading to v0.11.10.

For Raman spectra, use a desktop mouse or the exported CSV to check values. The cursor may stay at its previous reading on touchscreens.

**2-D grid**: `--grid` reads a table whose first row is X and first column is Y (or a `{x,y,values}` JSON), draws the heatmap at real coordinate midpoints (non-equidistant, ascending or descending axes), shows X/Y profiles, and exports the full matrix or the current profile CSV — tap the heatmap to lock a point before exporting. The full-matrix CSV keeps both axis coordinates and raw cell values (its top-left corner is empty; units live in the `--grid-x`/`--grid-y`/`--grid-value` labels, not in the matrix CSV), while the profile CSV header carries those labels and the filename marks the fixed coordinate. The on-screen reading is rounded; exported CSVs keep raw values.

**Privacy**: everything runs locally. SpectraFlow's own local script and the self-contained preview HTML upload nothing and call no cloud AI/identification/stats services, and the preview HTML loads no external assets. Whether your host's model/session goes online and how it treats the conversation or files is governed by the host and your settings, not by SpectraFlow; don't send sensitive files to a cloud-connected service.

**Limitations**: Surface Xplorer Version2 UFS (Wavelength nm / Time / dA-DA) is parsed directly; other UFS versions or signal types are rejected (export a text matrix); TRPL spatial-mapping SDT is not supported; AFM background subtraction is not in the offline preview; XRD phase identification is disabled; TEM/SEM need calibration for physical units.

Full details (Chinese) are above and in [`references/capabilities.md`](references/capabilities.md). License: see [LICENSE](LICENSE).
