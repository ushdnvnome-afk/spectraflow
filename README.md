# SpectraFlow Skill

在 WorkBuddy、Claude Code、Codex 等支持 Agent Skills 的宿主里，用SpectraFlow 的本地工具处理多通道实验记录、光谱、显微与数值网格数据：UV-Vis、Raman（点谱与面扫）、TAS、FTIR、NMR、XRD、PL、TRPL、AFM、TEM、SEM，任意两列数值一维谱，以及二维矩形数值网格。

指定要处理的文件并告诉 Agent「用 SpectraFlow 处理一下这个数据」，它会按文件内容证据选择处理方式（或按你指定的类型），**默认生成一个交互式离线 HTML 预览**（支持读数，具体控件因数据类型而异），并给出以实测峰位、谱型和拟合结果为依据的初步分析。证据充分时直接处理；类型不明但坐标可靠时先做中性原值预览；你只要论文图、数值、转换或基于已有结果的追问时按需完成，不强行生成 HTML。

## 安装与升级

**环境要求**

- 支持 Agent Skills 的宿主（WorkBuddy / Claude Code / Codex 等）
- Node.js 22 或更新版本（终端运行 `node -v` 确认）
- 允许宿主执行本地脚本，且浏览器能打开离线 HTML 预览

**方式一：使用本地分发包（推荐）**

1. 取得最新 `spectraflow-skill-x.y.z.zip` 并解压，得到 `spectraflow/` 文件夹；
2. 把整个文件夹放到宿主的用户级技能目录：
   - WorkBuddy：`~/.workbuddy/skills/spectraflow/`
   - CodeBuddy 项目安装使用 `.codebuddy/skills/spectraflow/`
   - DeepSeek Harness 用户安装使用 `~/.dsh/skills/spectraflow/`
   - Claude Code：`~/.claude/skills/spectraflow/`
   - 其他宿主：放到该宿主的 skills 目录，文件夹名保持 `spectraflow`
3. 重新打开会话，指定文件并说「处理一下这个数据」或「用 SpectraFlow 按拉曼处理」。

**方式二：有权限时克隆本仓库**

```sh
git clone https://github.com/ushdnvnome-afk/spectraflow-skill.git ~/.claude/skills/spectraflow
# WorkBuddy 用户把目标路径换成 ~/.workbuddy/skills/spectraflow
```

升级前先保留个人修改。用新版分发包覆盖原文件夹，或在克隆的技能目录里执行 `git pull --ff-only`。重新打开会话，确认加载的 `SKILL.md` 中版本为 `0.11.3`。已有 HTML 保留生成时的功能，要使用新版拖选功能，请从原始数据重新生成预览。新版 AFM 也需重新从原数据生成。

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
- 上述「不上传」仅指 SpectraFlow 自身：你所用宿主的模型/会话是否联网、如何处理对话与文件，由宿主与你的设置决定，与 SpectraFlow 无关。请勿把敏感文件交给会联网的云端服务。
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

**SpectraFlow Skill** processes spectroscopy, microscopy and numeric-grid data locally inside any Agent Skills host (WorkBuddy, Claude Code, Codex, ...): UV-Vis, Raman (point spectra & mapping), TAS, FTIR, NMR, XRD, PL, TRPL, AFM, TEM, SEM, generic 1-D spectra and 2-D rectangular grids. It produces a fully offline interactive HTML preview next to your data file plus a short key-point analysis. With clear evidence it processes directly; when the type is unclear but the coordinates are reliable it shows a neutral raw-value preview; paper figures, numbers or exports are produced on demand.

**Install**: use the local `spectraflow-skill-x.y.z.zip` package (or clone this repository if you have access), unzip, and place the `spectraflow/` folder in `~/.workbuddy/skills/` or `~/.claude/skills/`.

**Requirements**: Node.js 22+, a host that can run local scripts, and JavaScript in the browser that opens the preview.

**Multi-channel tables** support UTF-8 CSV, TSV and JSON with `columns` and `rows`. Run `node scripts/spectraflow.mjs --table "run.csv" --x 2` to use the second column as the horizontal axis. Drag to select a range. Both ends snap to sampled values. Check the bounds and row count before exporting the selected numeric channels. Regenerate older previews after upgrading to v0.11.1.

For Raman spectra, use a desktop mouse or the exported CSV to check values. The cursor may stay at its previous reading on touchscreens.

**2-D grid**: `--grid` reads a table whose first row is X and first column is Y (or a `{x,y,values}` JSON), draws the heatmap at real coordinate midpoints (non-equidistant, ascending or descending axes), shows X/Y profiles, and exports the full matrix or the current profile CSV — tap the heatmap to lock a point before exporting. The full-matrix CSV keeps both axis coordinates and raw cell values (its top-left corner is empty; units live in the `--grid-x`/`--grid-y`/`--grid-value` labels, not in the matrix CSV), while the profile CSV header carries those labels and the filename marks the fixed coordinate. The on-screen reading is rounded; exported CSVs keep raw values.

**Privacy**: everything runs locally. SpectraFlow's own local script and the self-contained preview HTML upload nothing and call no cloud AI/identification/stats services, and the preview HTML loads no external assets. Whether your host's model/session goes online and how it treats the conversation or files is governed by the host and your settings, not by SpectraFlow; don't send sensitive files to a cloud-connected service.

**Limitations**: Surface Xplorer Version2 UFS (Wavelength nm / Time / dA-DA) is parsed directly; other UFS versions or signal types are rejected (export a text matrix); TRPL spatial-mapping SDT is not supported; AFM background subtraction is not in the offline preview; XRD phase identification is disabled; TEM/SEM need calibration for physical units.

Full details (Chinese) are above and in [`references/capabilities.md`](references/capabilities.md). License: see [LICENSE](LICENSE).
