# SpectraFlow Skill

[**SpectraFlow 官网**](https://www.spectraflow.cn/) · [支持的数据与格式](#支持的数据与格式) · [快速安装](#快速安装) · [问题反馈](https://github.com/ushdnvnome-afk/spectraflow-skill/issues) · [English](#english)

**把仪器文件交给 AI 助手，用一句话生成可以读数、对比和导出的交互图。**

在 WorkBuddy、Codex 等客户端中选中 SpectraFlow，附上实验文件，就可以开始提问。

> 帮我画出这份瞬态吸收数据的热图，提取 550 nm 和 700 nm 处的动力学曲线，比较两个波长的信号衰减。

打开生成的离线 HTML，在热图上选定波长和延迟时间，就能联动查看该波长的动力学曲线和该时刻的瞬态光谱。

也可以直接访问 [SpectraFlow 在线平台](https://www.spectraflow.cn/)，无需安装 Skill。

## 支持的数据与格式

SpectraFlow 内置多个专业科研数据分析模块，支持多种实验类型、仪器原生文件及通用科研数据格式。

**SpectraFlow 的数据处理能力不限于下方列出的格式。**

借助 AI Agent 的自主编程与数据分析能力，即使遇到尚未内置支持的仪器或文件格式，也可以尝试自主解析文件、提取实验数据、调用已有的专业分析与绘图工具，或根据数据特点生成定制化的交互式可视化结果。

你可以直接提供仪器原始文件，无需提前转换格式。即使没有找到对应的实验类型，也可以交给 SpectraFlow 尝试处理。

### 通用数据格式

大多数实验类型均支持 CSV、TSV、TXT 等常见文本数据格式，包括但不限于：

- 双列及多列光谱数据
- 多样品、多组分实验数据
- 时间序列及多通道实验记录
- 二维数值矩阵及空间扫描数据
- 带有仪器参数、表头及单位信息的导出文件

以下主要列出各实验类型支持的仪器原生格式、特殊数据格式及主要分析功能。

### 光谱与衍射分析

| 实验类型 | 支持的仪器及文件格式 | 主要功能 |
|---|---|---|
| **UV-Vis** 紫外可见吸收光谱 | Agilent Cary DSW、多信号光谱、配对双表头数据等 | 吸收光谱分析、特征峰标注、多样品对比、交互读数 |
| **Raman** 拉曼光谱 | Renishaw WiRE WDF、HORIBA LabSpec L6S、LabSpec TXT、WITec WIP、WITec Suite MAT、Ocean Insight OceanView TXT 等 | 宇宙射线尖峰修复、基线校正、峰位分析、归一化、多谱叠加与堆叠 |
| **Raman Mapping** 拉曼面扫 | HORIBA LabSpec L6M、LabSpec Mapping TXT、WITec WIP 等 | 二维空间成像、逐点光谱查看、峰高与峰面积分布、峰位与峰宽成像、平均光谱、组分分析、图像混色 |
| **FTIR** 傅里叶变换红外光谱 | Thermo OMNIC SPA、JCAMP-DX（JDX 数值表）、波数–吸光度及透过率数据等 | 基线校正、平滑、导数、吸光度与透过率转换、特征峰标注、多谱对比 |
| **NMR** 核磁共振波谱 | Bruker 已处理的一维谱 `1r` + `procs`，配套 `acqus`、`title`、`intrng` 文件、ppm 坐标光谱等 | 化学位移分析、峰位标注、积分、多谱对比 |
| **XRD** X 射线衍射 | Rigaku RASX、符合要求的 Rigaku RAS、具有明确 2θ 坐标的衍射数据等 | 衍射峰分析、基线处理、峰位标注、多谱对比 |
| **PL** 光致发光光谱 | Hitachi FDS、HORIBA LabSpec L6S（波长轴）、发射及激发光谱数据等 | 特征峰分析、归一化、多谱对比、交互式拟合 |

> **关于拉曼面扫**
>
> Renishaw WDF、WITec MAT 等文件中的多条光谱也可以读取。对于尚未直接支持二维成像的文件，AI Agent 可尝试进一步解析空间坐标与光谱数据，重建特征峰分布图及交互式面扫视图，具体取决于文件结构和坐标信息的完整性。

### 时间分辨光谱

| 实验类型 | 支持的仪器及文件格式 | 主要功能 |
|---|---|---|
| **TAS** 瞬态吸收光谱 | Surface Xplorer UFS（Version2）、波长–时间–吸收变化量二维矩阵等 | 二维瞬态吸收热图、瞬态光谱、动力学曲线、三图联动、特征波长提取、指数衰减拟合、表观寿命分析 |
| **TRPL** 时间分辨光致发光 | SDT、ASC、时间–光子计数及荧光衰减曲线等 | 衰减曲线分析、单指数、双指数及三指数拟合、寿命计算、多样品对比 |

### 显微成像与表面形貌

| 实验类型 | 支持的仪器及文件格式 | 主要功能 |
|---|---|---|
| **AFM** 原子力显微镜 | Shimadzu SPM-9700 SSP、Bruker Icon SPM、二维高度矩阵等 | 表面形貌分析、平面展平、粗糙度计算、交互式划线剖面、三维形貌展示 |
| **TEM** 透射电子显微镜 | TIFF、PNG、JPEG、二维灰度及像素强度矩阵等 | 图像查看、快速傅里叶变换（FFT）、晶格间距分析、强度剖面 |
| **SEM** 扫描电子显微镜 | TIFF、PNG、JPEG、二维灰度及像素强度矩阵等 | 表面形貌分析、颗粒分割、颗粒计数、粒径分布统计 |

显微图像支持符合读取要求的单幅 TIFF、8 位 PNG 和 JPEG 文件。晶格间距、粒径等实际物理尺寸的测量需要可靠的空间标定信息。

### 更多实验类型

除上述专业分析模块外，SpectraFlow 还可以结合 AI Agent 的自主解析、编程和科学计算能力，尝试处理更多类型的科研数据。

| 研究领域 | 实验及数据类型示例 |
|---|---|
| **电化学** | 循环伏安法（CV）、线性扫描伏安法（LSV）、电化学阻抗谱（EIS）、恒流充放电（GCD）、计时电流法（CA）等 |
| **光谱与能谱** | X 射线光电子能谱（XPS）、电子顺磁共振（EPR/ESR）、圆二色谱（CD）、紫外光电子能谱（UPS）、能量色散谱（EDS）等 |
| **热分析** | 热重分析（TGA）、差示扫描量热法（DSC）、差热分析（DTA）、微分热重分析（DTG）等 |
| **色谱与质谱** | 高效液相色谱（HPLC）、气相色谱（GC）、质谱（MS）、液质联用（LC-MS）、气质联用（GC-MS）等 |
| **光电性能** | I-V 曲线、J-V 曲线、外量子效率（EQE）、光电响应、光开关循环测试等 |
| **电学与磁学** | 电阻率、霍尔效应、介电性能、磁滞回线、磁化强度随温度变化等 |
| **力学性能** | 应力–应变曲线、拉伸测试、压缩测试、纳米压痕、疲劳测试等 |
| **动力学与稳定性** | 反应动力学、浓度变化、催化性能、循环稳定性、老化测试等 |
| **其他实验记录** | 温度、压力、电压、电流、传感器数据、多通道采集记录、时间序列及二维扫描数据等 |

以上为可扩展的应用场景，具体分析能力取决于可提取的实验数据、文件结构、AI 模型及其运行环境。

### 更多文件格式

AI Agent 还可以借助本地数据读取与科学计算工具，从以下文件中提取实验数据，并进一步进行分析和交互式可视化。

| 文件类别 | 格式示例 |
|---|---|
| **电子表格** | Excel（XLS、XLSX）、CSV、TSV 等 |
| **文档与实验报告** | PDF、Word、PowerPoint、HTML 等 |
| **科学数据文件** | MATLAB MAT、HDF5、H5、NumPy NPY/NPZ 等 |
| **结构化数据** | JSON、XML、嵌套数组等 |
| **图像文件** | TIFF、PNG、JPEG、BMP、GIF、WebP、HEIF 等 |
| **压缩文件与数据目录** | ZIP、仪器实验目录、多文件组合数据等 |
| **其他仪器原生文件** | 具有可解析数据结构的二进制文件、厂商专用格式及自定义数据文件等 |

### 交互式可视化与数据导出

根据实验类型及数据特点，SpectraFlow 可以提供以下交互式视图：

| 可视化类型 | 交互功能 |
|---|---|
| **一维曲线与光谱** | 缩放、平移、游标读数、峰谷标注、曲线选择 |
| **多谱对比** | 样品切换、叠加、堆叠、归一化、独立显示 |
| **二维热图** | 坐标读数、位置锁定、横纵剖面、矩阵导出 |
| **多维光谱** | 空间分布、光谱与动力学曲线联动 |
| **三维形貌** | 旋转、缩放、高度调节、表面形貌观察 |
| **多通道实验数据** | 横轴切换、通道选择、区间读数、分组对比 |

支持根据具体任务生成和导出 **HTML 交互文件、SVG 矢量图、高清 PNG 图片、CSV 数据表**等。

> **没有找到你的仪器或数据格式？**
>
> 直接将文件交给 SpectraFlow，并告诉它你想分析什么。
>
> SpectraFlow 可以根据实际文件内容，自主选择解析方式、分析方法及可视化方案。对于无法直接读取的专用格式，也可以尝试编写本地解析程序或使用其他合适的数据处理工具。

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
