# SpectraFlow Skill

[**SpectraFlow 官网**](https://www.spectraflow.cn/) · [支持的数据与格式](#支持的数据与格式) · [快速安装](#快速安装) · [问题反馈](https://github.com/ushdnvnome-afk/spectraflow-skill/issues) · [English](#english)

**把仪器文件交给 AI 助手，用一句话生成可以读数、对比和导出的交互图。**

在 WorkBuddy、Codex 等客户端中选中 SpectraFlow，附上实验文件，就可以开始提问。

> 帮我画出这份瞬态吸收数据的热图，提取 550 nm 和 700 nm 处的动力学曲线，比较两个波长的信号衰减。

打开生成的离线 HTML，在热图上选定波长和延迟时间，就能联动查看该波长的动力学曲线和该时刻的瞬态光谱。

也可以直接访问 [SpectraFlow 在线平台](https://www.spectraflow.cn/)，无需安装 Skill。

## 支持的数据与格式

SpectraFlow 内置 11 个专业模块。下表按实验类型列出可直接读取的仪器文件和表格。普通曲线、实验记录和二维矩阵见[通用数据格式](#通用数据格式)。Excel、PDF、HDF5 等文件见[提取与转换](#需要先提取或转换的文件)。

### 时间分辨光谱

| 实验类型 | 可直接读取的文件 | 数据要求与分析功能 |
| --- | --- | --- |
| **瞬态吸收（TAS）** | Surface Xplorer Version2 `.ufs`，或波长 × 时间矩阵 `.csv`、`.tsv`、`.txt` | UFS 需要波长轴 `Wavelength`（nm）、时间轴 `Time`（`ps`、`ns`、`us`、`ms` 或 `s`）和 `dA` 或 `DA` 信号（单位为 `OD` 或留空）。支持热图、瞬态光谱、动力学曲线和单波长表观寿命拟合，不含全局拟合。 |
| **时间分辨光致发光（TRPL）** | 单点衰减 `.sdt`、`.asc`，或时间与强度数据 `.csv`、`.tsv`、`.txt` | 支持多条衰减曲线对比、单指数、双指数和三指数拟合。空间面扫 SDT 需先导出所选位置的衰减曲线。 |

**TAS 文本矩阵** 的左上角填 `0`，首行其余各列填延迟时间（ps），首列其余各行填波长（nm），交叉位置填对应的 ΔA。至少需要 10 个时间点和 11 行有效波长数据。其他版本的 UFS 也可以从仪器软件导出为这种矩阵。

### 光谱与衍射

| 实验类型 | 可直接读取的文件 | 数据要求与分析功能 |
| --- | --- | --- |
| **紫外可见吸收（UV-Vis）** | Cary `.dsw`，双列、多信号或配对双表头的 `.csv`、`.tsv`、`.txt` | 可比较单个文件内的多条曲线或多个样品，标注峰位并导出图表。DSW 需确认信号单位。 |
| **拉曼点谱（Raman）** | Renishaw `.wdf`、HORIBA LabSpec `.l6s`、WITec `.wip`、WITec Suite 导出的 Level-5 `.mat`，以及 `.csv`、`.tsv`、`.txt` | 支持单谱、同一张表内的多条光谱及最多 64 个点谱文件。可修复尖峰、校正基线、标注峰位、归一化、叠加或堆叠显示。 |
| **拉曼面扫（Raman Mapping）** | HORIBA LabSpec `.l6m`、LabSpec 面扫 `.txt`、WITec `.wip` | 在图上选点看谱，按峰高、面积、峰位或峰宽成像，提取平均谱、分析组分、混色并导出 PNG 或 CSV。 |
| **傅里叶变换红外（FTIR）** | Thermo `.spa`、JCAMP-DX（`.jdx` 数值表）、双列 `.csv`、`.tsv`、`.txt` | 横轴为波数（cm⁻¹）。支持吸光度与透过率转换、基线校正、平滑、导数和多谱对比。JCAMP-DX 需包含 `##XYDATA` 数值表，仅有峰表或采用压缩编码时请先导出双列数据。 |
| **核磁共振（NMR）** | Bruker 已处理的一维谱 `1r` 和 `procs`，可附 `acqus`、`title`、`intrng`，或以 ppm 为横轴的 `.csv`、`.tsv` | 支持峰位标注、积分和多谱对比。可提供包含配套文件的单个实验目录。原始 FID 需先在仪器软件中处理。 |
| **X 射线衍射（XRD）** | Rigaku `.rasx`、单次等步长扫描的 Rigaku RAS v1 文本（`.ras`），或明确标出 2θ（°）和强度的 `.csv`、`.tsv`、`.txt` | 支持基线处理、衍射峰标注和多谱对比，不含物相鉴定。使用 RAW 或 JADE 文件时，建议先从仪器软件导出带 2θ 表头的文本数据。 |
| **光致发光（PL）** | Hitachi `.fds`、以波长（nm）为横轴的 LabSpec `.l6s`，以及 `.csv`、`.tsv`、`.txt` | 支持发射谱与激发谱、峰位标注、归一化、多谱对比和交互式拟合。 |

同为 `.l6s` 文件，拉曼位移（cm⁻¹）与发光波长（nm）对应不同的横轴。导出文本时请保留列名和单位。LabSpec 视频记录不含可直接使用的光谱。

### 显微成像与表面形貌

| 实验类型 | 可直接读取的文件 | 数据要求与分析功能 |
| --- | --- | --- |
| **原子力显微镜（AFM）** | Shimadzu SPM-9700 `.ssp`、Bruker Icon `.spm`，或 `.csv`、`.tsv`、`.txt` 高度矩阵 | 每次读取一个高度矩阵。支持平面展平、粗糙度计算、划线剖面、三维形貌和剖面 CSV 导出。请保留扫描范围和高度单位。 |
| **透射电子显微镜（TEM）** | 单幅 TIFF、8 位 PNG、8 位 JPEG，或 `.csv`、`.tsv`、`.txt` 像素矩阵 | 支持全图快速傅里叶变换（FFT）、晶格间距分析和线剖面。 |
| **扫描电子显微镜（SEM）** | 单幅 TIFF、8 位 PNG、8 位 JPEG，或 `.csv`、`.tsv`、`.txt` 像素矩阵 | 支持形貌查看、颗粒分割、计数和等效圆直径分布统计。 |

- **TIFF** 支持未压缩或标准 LZW 压缩的单幅图像。灰度图可使用 8、16、32 位整数或 32、64 位浮点数，RGB 图像限每通道 8 位。多页 TIFF、BigTIFF 请逐幅导出为普通 TIFF。
- **尺寸标定** 计算晶格间距或实际粒径时，请保留像素尺寸元数据，或提供每像素对应的实际长度（如 nm/px）。JPEG 有损压缩，定量分析优先使用原始矩阵或无损图像。

### 通用数据格式

| 数据类型 | 文件与布局 | 适用场景 |
| --- | --- | --- |
| **两列数值曲线** | `.csv`、`.tsv`、`.txt`，每行一对 X、Y 数值，至少 5 个不同的 X 值 | 查看圆二色谱（CD）、电子顺磁共振（EPR）、X 射线光电子能谱（XPS）、色谱、热分析等导出的曲线，读数并标注峰谷。 |
| **多通道表格与时间序列** | UTF-8 编码的 CSV、TSV、分号分隔表格，或包含 `columns` 和 `rows` 的 JSON | 比较多路温度、电压、电流等记录。可切换横轴、按单位分图、锁定读数、按通道和范围导出 CSV。重复坐标按原行保留，缺测处断线。 |
| **同单位多曲线** | 2–8 个同量纲数值通道，共用严格递增的横轴，列名唯一且无缺值 | 在同一坐标系比较多个探头或样品的变化。 |
| **二维矩形网格** | 首行 X、首列 Y 的 `.csv`、`.tsv`、`.txt` 数值表（左上角可空），或包含 `x`、`y`、`values` 的 JSON | 支持升序、降序和非等距坐标。可查看热图、横纵剖面，导出完整矩阵或所选剖面。 |

循环伏安（CV）等往返扫描中，同一电位可能对应多个电流值。请保留原始采集顺序和循环编号，按多通道表格读取，避免丢失回扫数据。

### 需要先提取或转换的文件

以下文件可由 Agent 借助运行环境中已有的工具先提取数据。能否读取取决于文件内部结构和可用工具。

| 文件类型 | 可提取的内容或建议的导出方式 |
| --- | --- |
| Excel（XLSX）、Word（DOCX）、PowerPoint（PPTX）、PDF、HTML | 提取表格、嵌入数值或原图。只有截图或扫描页时，读图估值仅适合观察趋势。 |
| HDF5、MATLAB MAT（含 v7.3）、嵌套 JSON、ZIP | 读取数组、坐标与单位，或解压其中的仪器文件。WITec Suite 专用 MAT 的直接读取条件见上表。 |
| BMP、GIF、WebP、HEIF | 将所需图像或帧转换为 8 位 PNG 或 TIFF。 |
| DM3、DM4、EMD 等电镜原生文件 | 建议在仪器软件中导出单幅 TIFF 或像素矩阵，并保留像素尺寸。 |

## 快速安装

将以下内容发给支持本地脚本的 Agent 即可。

```text
请从 https://github.com/ushdnvnome-afk/spectraflow-skill 安装 SpectraFlow。
请检查 Node.js 版本是否为 22 或更高，将整个仓库放入当前客户端技能目录下的 spectraflow 文件夹，
确认入口为 spectraflow/SKILL.md，并检查客户端能否识别该技能。
```

WorkBuddy 用户可直接在技能商店搜索 **SpectraFlow**。其他客户端也可[下载通用 ZIP](https://github.com/ushdnvnome-afk/spectraflow-skill/archive/refs/heads/main.zip)，解压后将文件夹改名为 `spectraflow`，放入技能目录。

---

**离线 HTML 含有实验数据，分享前请检查文件内容。** SpectraFlow 脚本和预览本身不会上传数据，AI 客户端如何处理文件取决于其服务和设置。向 [Issues](https://github.com/ushdnvnome-afk/spectraflow-skill/issues) 反馈问题时，请使用脱敏或合成样例。

[更新记录](CHANGELOG.md) · [使用许可](LICENSE) · [第三方组件许可](THIRD-PARTY-NOTICES.txt)

---

## English

[**SpectraFlow website**](https://www.spectraflow.cn/) · [Download ZIP](https://github.com/ushdnvnome-afk/spectraflow-skill/archive/refs/heads/main.zip) · [Report an issue](https://github.com/ushdnvnome-afk/spectraflow-skill/issues)

**Explore scientific data in your AI assistant and open the interactive results offline.**

> Plot a transient absorption heatmap. Extract the kinetics at 550 and 700 nm and compare how the two signals decay.

### Supported files

| Technique | Direct input examples |
| --- | --- |
| Transient absorption (TAS) | Surface Xplorer Version2 UFS (wavelength in nm, time, dA/DA) or a CSV, TSV or TXT matrix with delays in ps across the top, wavelengths in nm down the first column and zero in the top-left cell |
| Time-resolved photoluminescence (TRPL) | Single-point SDT, ASC or time–intensity tables. Export individual decay curves from spatial maps first. |
| Raman | Renishaw WDF, LabSpec L6S, WITec WIP, WITec Suite Level-5 MAT and text spectra. For mapping, use LabSpec L6M, mapping TXT or WITec WIP. |
| UV-Vis | Cary DSW with confirmed signal units and two-column, multichannel or paired-header text spectra |
| Photoluminescence (PL) | Hitachi FDS, wavelength-based LabSpec L6S and text spectra |
| FTIR | Thermo SPA, numeric JCAMP-DX XYDATA and two-column wavenumber tables |
| NMR | Processed Bruker 1D data (`1r` plus `procs`) or ppm CSV/TSV |
| XRD | Rigaku RASX, compatible single-scan RAS v1 files or tables with explicit 2θ and intensity columns |
| AFM | Shimadzu SSP, Bruker Icon SPM or a single height matrix |
| TEM | Single-image TIFF, 8-bit PNG or JPEG, or a numeric pixel matrix. Supply pixel calibration for lattice spacing. |
| SEM | The same image formats and pixel matrices as TEM. Supply pixel calibration for physical particle sizes. |
| General data | Two-column curves, multichannel logs, time series and rectangular grids in text or structured JSON. Preserve acquisition order for cyclic scans. |

Local tools can also extract tables, arrays and images from Office documents, PDF, HTML, HDF5, other MAT files and ZIP archives. Availability depends on the file layout and installed readers.

### Installation

Ask your agent to check for Node.js 22+ and install the full [repository](https://github.com/ushdnvnome-afk/spectraflow-skill) in a `spectraflow` folder under your client’s skills directory. The entry point is `spectraflow/SKILL.md`. WorkBuddy users can install **SpectraFlow** from the skill store.

The HTML contains measurement data. Review it before sharing and check your AI client's data settings.
