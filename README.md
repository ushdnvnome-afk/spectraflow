# SpectraFlow Skill

[**SpectraFlow 官网**](https://www.spectraflow.cn/) · [支持的数据与格式](#支持的数据与格式) · [快速安装](#快速安装) · [问题反馈](https://github.com/ushdnvnome-afk/spectraflow-skill/issues) · [English](#english)

**把仪器文件交给 AI 助手，用一句话生成可以读数、对比和导出的交互图。**

在 WorkBuddy、Codex 等客户端中选中 SpectraFlow，附上实验文件，就可以开始提问。

> 如：帮我画出这份瞬态吸收数据的热图，提取 550 nm 和 700 nm 处的动力学曲线，比较两个波长的信号衰减。

打开生成的离线 HTML，在热图上选定波长和延迟时间，就能联动查看该波长的动力学曲线和该时刻的瞬态光谱。

也可以直接访问 [SpectraFlow 在线平台](https://www.spectraflow.cn/)，无需安装 Skill。

## 支持的数据与格式

SpectraFlow 内置多个专业科研数据分析模块，支持多种实验类型、仪器原生文件及通用科研数据格式。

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


### 除上述专业分析模块外，SpectraFlow 可基于大模型自主解析、编程和科学计算能力，尝试处理更多实验类型及相关科研数据。

### 更多实验类型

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


### 更多文件格式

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

| 可视化类型 | 交互功能 |
|---|---|
| **一维曲线与光谱** | 缩放、平移、游标读数、峰谷标注、曲线选择 |
| **多谱对比** | 样品切换、叠加、堆叠、归一化、独立显示 |
| **二维热图** | 坐标读数、位置锁定、横纵剖面、矩阵导出 |
| **多维光谱** | 空间分布、光谱与动力学曲线联动 |
| **三维形貌** | 旋转、缩放、高度调节、表面形貌观察 |
| **多通道实验数据** | 横轴切换、通道选择、区间读数、分组对比 |

支持根据具体任务生成和导出 **HTML 交互文件、SVG 矢量图、高清 PNG 图片、CSV 数据表**等。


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

[**SpectraFlow website**](https://www.spectraflow.cn/) · [Supported data and formats](#supported-data-and-formats) · [Quick install](#quick-install) · [Report an issue](https://github.com/ushdnvnome-afk/spectraflow-skill/issues) · [简体中文](#spectraflow-skill)

**Turn an instrument file into an interactive plot with a single prompt. Read values, compare samples, and export the data.**

Select SpectraFlow in WorkBuddy, Codex, or another compatible client. Attach your experimental data and ask a question.

> Plot a heatmap of this transient absorption dataset. Extract the kinetic traces at 550 nm and 700 nm and compare how the signals decay at the two wavelengths.

Open the generated HTML file offline. Select a wavelength and a delay time on the heatmap to see the kinetic trace at that wavelength and the transient spectrum at that delay. Both views update together as you change your selection.

You can also use [SpectraFlow online](https://www.spectraflow.cn/) without installing the skill.

### Supported data and formats

SpectraFlow includes specialized analysis modules for a range of experimental techniques. They can read both native instrument files and common scientific data formats.

#### Common data formats

For most techniques, SpectraFlow can read CSV, TSV, TXT, and other plain-text files in a variety of layouts.

- Two-column and multicolumn spectra
- Measurements from multiple samples or components
- Time series and multichannel experimental records
- Two-dimensional numerical matrices and spatial scans
- Instrument exports with acquisition parameters, column headers, and units

The tables below list native instrument formats, technique-specific data layouts, and the main analyses available for each technique.

#### Spectroscopy and diffraction

| Technique | Supported instruments and file formats | Analysis and visualization |
| --- | --- | --- |
| **UV-Vis** · Ultraviolet–visible absorption spectroscopy | Agilent Cary DSW, spectra with multiple signals, and tables with paired columns and two header rows | Analyze absorption spectra, label characteristic peaks, compare samples, and read values with an interactive cursor. |
| **Raman spectroscopy** | Renishaw WiRE WDF, HORIBA LabSpec L6S and TXT, WITec WIP, WITec Suite MAT, and Ocean Insight OceanView TXT | Remove cosmic-ray spikes, correct baselines, analyze peak positions, normalize intensities, and overlay or stack spectra. |
| **Raman mapping** | HORIBA LabSpec L6M, LabSpec Mapping TXT, and WITec WIP | Inspect the spectrum at each point on a 2D map. Map peak height, area, position, and width. Calculate average spectra, analyze components, and combine maps into color composites. |
| **FTIR** · Fourier transform infrared spectroscopy | Thermo OMNIC SPA, JCAMP-DX (JDX numerical tables), and absorbance or transmittance data plotted against wavenumber | Correct baselines, smooth spectra, calculate derivatives, convert between absorbance and transmittance, label characteristic peaks, and compare spectra. |
| **NMR** · Nuclear magnetic resonance spectroscopy | Processed 1D Bruker spectra (`1r` and `procs`), optional companion files (`acqus`, `title`, `intrng`), and spectra with chemical shifts in ppm | Analyze chemical shifts, label peaks, integrate signals, and compare spectra. |
| **XRD** · X-ray diffraction | Rigaku RASX, compatible Rigaku RAS files, and diffraction data with an explicitly labeled 2θ axis | Analyze and label diffraction peaks, correct baselines, and compare diffraction patterns. |
| **PL** · Photoluminescence spectroscopy | Hitachi FDS, HORIBA LabSpec L6S with a wavelength axis, and emission or excitation spectra | Analyze characteristic peaks, normalize intensities, compare spectra, and fit curves interactively. |

#### Time-resolved spectroscopy

| Technique | Supported instruments and file formats | Analysis and visualization |
| --- | --- | --- |
| **TAS** · Transient absorption spectroscopy | Surface Xplorer UFS (Version2) and 2D matrices of absorbance change (ΔA) as a function of wavelength and delay time | Explore a 2D heatmap, transient spectra, and kinetic traces in three linked views. Extract traces at selected wavelengths, fit exponential decays, and estimate apparent lifetimes. |
| **TRPL** · Time-resolved photoluminescence | SDT, ASC, photon counts versus time, and fluorescence decay curves | Analyze decays, fit single-, double-, or triple-exponential models, calculate lifetimes, and compare samples. |

#### Microscopy and surface topography

| Technique | Supported instruments and file formats | Analysis and visualization |
| --- | --- | --- |
| **AFM** · Atomic force microscopy | Shimadzu SPM-9700 SSP, Bruker Icon SPM, and 2D height matrices | Examine surface topography, level the image by subtracting a fitted plane, calculate roughness, draw interactive line profiles, and view the surface in 3D. |
| **TEM** · Transmission electron microscopy | TIFF, PNG, JPEG, and 2D arrays of grayscale or pixel intensity values | Inspect images, compute fast Fourier transforms (FFT), measure lattice spacings, and extract intensity profiles. |
| **SEM** · Scanning electron microscopy | TIFF, PNG, JPEG, and 2D arrays of grayscale or pixel intensity values | Examine surface morphology, segment and count particles, and calculate particle size distributions. |

Supported microscopy images include compatible single-image TIFF files, 8-bit PNG files, and 8-bit JPEG files. Measuring lattice spacings or particle sizes in physical units requires reliable spatial calibration.

#### Additional experimental techniques

For experiments beyond the built-in modules, the AI agent running SpectraFlow can interpret file structures, write code, and perform scientific calculations. The examples below illustrate what the agent can attempt with the available data and tools.

| Research area | Examples of experiments and data |
| --- | --- |
| **Electrochemistry** | Cyclic voltammetry (CV), linear sweep voltammetry (LSV), electrochemical impedance spectroscopy (EIS), galvanostatic charge–discharge (GCD), and chronoamperometry (CA) |
| **Spectroscopy and spectrometry** | X-ray photoelectron spectroscopy (XPS), electron paramagnetic resonance (EPR/ESR), circular dichroism (CD), ultraviolet photoelectron spectroscopy (UPS), and energy-dispersive X-ray spectroscopy (EDS) |
| **Thermal analysis** | Thermogravimetric analysis (TGA), differential scanning calorimetry (DSC), differential thermal analysis (DTA), and derivative thermogravimetry (DTG) |
| **Chromatography and mass spectrometry** | High-performance liquid chromatography (HPLC), gas chromatography (GC), mass spectrometry (MS), liquid chromatography–mass spectrometry (LC-MS), and gas chromatography–mass spectrometry (GC-MS) |
| **Optoelectronic characterization** | Current–voltage (I-V) curves, current density–voltage (J-V) curves, external quantum efficiency (EQE), photoresponse, and repeated light on/off cycles |
| **Electrical and magnetic properties** | Resistivity, the Hall effect, dielectric properties, hysteresis loops, and magnetization as a function of temperature |
| **Mechanical properties** | Stress–strain curves, tensile and compression tests, nanoindentation, and fatigue tests |
| **Kinetics and stability** | Reaction kinetics, concentration changes, catalytic activity, cycling stability, and aging tests |
| **Other experimental records** | Temperature, pressure, voltage, current, sensor readings, multichannel acquisition logs, time series, and 2D scans |

#### Additional file formats

| File category | Examples |
| --- | --- |
| **Spreadsheets and tables** | Excel (XLS, XLSX), CSV, and TSV |
| **Documents and lab reports** | PDF, Word, PowerPoint, and HTML |
| **Scientific data files** | MATLAB MAT, HDF5 (H5), and NumPy NPY/NPZ |
| **Structured data** | JSON, XML, and nested arrays |
| **Images** | TIFF, PNG, JPEG, BMP, GIF, WebP, and HEIF |
| **Archives and data directories** | ZIP archives, experiment folders created by instrument software, and datasets spread across multiple files |
| **Other native instrument files** | Binary files with identifiable data structures, proprietary vendor formats, and custom formats |

#### Interactive visualization and data export

| View | Interactive features |
| --- | --- |
| **1D curves and spectra** | Zoom, pan, read values with a cursor, label peaks and troughs, and select individual curves. |
| **Multiple spectra** | Switch between samples, overlay or stack spectra, normalize intensities, and isolate individual spectra. |
| **2D heatmaps** | Read coordinates, lock a position, inspect horizontal and vertical profiles, and export the matrix. |
| **Multidimensional spectroscopy** | Explore spatial distributions and linked views of spectra and kinetic traces. |
| **3D surface topography** | Rotate and zoom the surface, adjust the vertical scale, and examine surface features. |
| **Multichannel measurements** | Change the horizontal axis, select channels, inspect values over a chosen range, and compare groups. |

Depending on the task, SpectraFlow can generate and export **interactive HTML files, SVG vector graphics, high-resolution PNG images, and CSV data tables**.

### Quick install

Send the following request to an AI agent that can run local scripts.

```text
Install SpectraFlow from the following repository.
https://github.com/ushdnvnome-afk/spectraflow-skill

Check that Node.js 22 or later is available. Place the entire repository
in a folder named spectraflow inside this client's skills directory.
Verify that the entry point is spectraflow/SKILL.md and that the client
can discover the skill.
```

In WorkBuddy, search for **SpectraFlow** in the skill store. For other clients, you can also [download the ZIP](https://github.com/ushdnvnome-afk/spectraflow-skill/archive/refs/heads/main.zip), extract it, rename the extracted folder to `spectraflow`, and place it in the client’s skills directory.

---

**The offline HTML file contains experimental data. Review its contents before sharing it.** SpectraFlow’s scripts and previews do not upload data. How your AI client handles files depends on the service and your settings. When reporting a problem in [GitHub Issues](https://github.com/ushdnvnome-afk/spectraflow-skill/issues), use anonymized or synthetic examples.

[Changelog](CHANGELOG.md) · [License](LICENSE) · [Third-party notices](THIRD-PARTY-NOTICES.txt)
