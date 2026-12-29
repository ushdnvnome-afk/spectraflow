# SpectraFlow Skill

[**SpectraFlow 官网**](https://www.spectraflow.cn/) · [快速安装](#快速安装) · [支持的数据与格式](#支持的数据与格式) · [问题反馈](https://github.com/ushdnvnome-afk/spectraflow-skill/issues) · [English](#english)

**把仪器文件交给 AI 助手，用一句话生成可以读数、对比和导出的交互图。**

在 WorkBuddy、Codex 等客户端中选中 SpectraFlow，附上实验文件，就可以开始提问。

> 把这三个样品的拉曼光谱叠在一起，标出主要峰位，再给我看归一化后的对比图。

打开生成的离线 HTML，就能单独勾选样品、切换叠加和堆叠视图、用游标查看强度。想进一步比较，可以接着问「以第一个样品为参照，另外两个样品的主峰分别偏移了多少？」

也可以直接访问 [SpectraFlow 在线平台](https://www.spectraflow.cn/)，无需安装 Skill。

## 还能做什么

| 实验数据 | 试着这样问 | 在预览中可以做什么 |
| --- | --- | --- |
| 瞬态吸收（TAS） | 550 nm 附近的信号如何随时间变化？ | 联动查看热图、瞬态光谱和动力学曲线 |
| 原子力显微镜（AFM） | 帮我看看表面形貌，算一下粗糙度。 | 旋转三维视图，在高度图上划线并导出剖面 |
| 时间分辨光致发光（TRPL） | 比较这两组样品的衰减寿命。 | 对比衰减曲线，查看拟合结果 |
| 多通道实验记录 | 25 到 50 秒内，两支探头的温差最大是多少？ | 锁定读数，拖选时间范围并导出选中通道的 CSV |

如果只需要数值、论文图或格式转换，直接说明即可。浏览器里的选区不会自动传回对话，追问时请写明区间或附上导出的 CSV。

## 快速安装

需要 **Node.js 22 或更高版本**，以及能读取文件、运行本地脚本的 AI 客户端。可在终端运行 `node -v` 查看版本。

### WorkBuddy

在技能商店搜索 **SpectraFlow** 并安装。新开会话，从技能列表选中 SpectraFlow，附上文件即可开始。如果已有 WorkBuddy 专用 ZIP，也可在客户端直接导入。

### Codex、Claude Code 等客户端

1. [下载 GitHub 通用 ZIP](https://github.com/ushdnvnome-afk/spectraflow-skill/archive/refs/heads/main.zip)，解压后将 `spectraflow-skill-main` 文件夹改名为 `spectraflow`。
2. 按下表放置整个文件夹，确保 `SKILL.md` 就在 `spectraflow/` 下。无需运行 `npm install`。
3. 新开会话，选中技能并附上数据。如果客户端无法直接显示预览，用浏览器打开生成的 HTML。

| 客户端 | 安装后的目录 | 如何调用 |
| --- | --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `~/.agents/skills/spectraflow/` 或 `<项目>/.agents/skills/spectraflow/` | 从技能列表选中，或输入 `$spectraflow 帮我看看这份数据` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/spectraflow/` 或 `<项目>/.claude/skills/spectraflow/` | 输入 `/spectraflow`，再说明任务 |
| CodeBuddy | `<项目>/.codebuddy/skills/spectraflow/` | 在项目会话中选中 SpectraFlow |
| DeepSeek Harness | `~/.dsh/skills/spectraflow/` | 指定使用 SpectraFlow |

<details>
<summary>使用 Git 安装与更新</summary>

首次安装到 Codex 个人目录时运行以下命令。其他客户端请替换目标路径。

```sh
git clone https://github.com/ushdnvnome-afk/spectraflow-skill.git ~/.agents/skills/spectraflow
```

更新时，在技能目录运行 `git pull --ff-only`，然后新开会话。已有的 HTML 不会自动更新，请用原始文件重新生成预览。

</details>

## 支持的数据与格式

内置 11 个专业模块，也能查看多通道表格、两列数值曲线和二维网格。常见文件包括 CSV、TSV、TXT 以及下列仪器格式。

| 实验类型 | 文件示例 | 常用功能 |
| --- | --- | --- |
| 拉曼光谱（Raman） | Renishaw WDF、LabSpec L6S/L6M、WITec WIP | 多谱对比、归一化、面扫选点看谱 |
| 紫外可见光谱（UV-Vis）、光致发光（PL） | Cary DSW、Hitachi FDS | 标注峰位、对比曲线、导出图表 |
| 红外光谱（FTIR） | Thermo SPA、JCAMP-DX 数值表 | 基线校正、平滑、导数 |
| 瞬态吸收（TAS）、时间分辨发光（TRPL） | Surface Xplorer Version2 UFS、单点衰减 SDT 或 ASC | 动力学曲线、寿命拟合 |
| 核磁共振（NMR） | Bruker 已处理的一维谱 `1r` 和 `procs` | 峰标、积分、多谱对比 |
| X 射线衍射（XRD） | Rigaku RASX、含 2θ 表头的文本数据 | 峰位比较，不含物相鉴定 |
| 原子力显微镜（AFM） | Shimadzu SSP、Bruker Icon SPM、高度矩阵 | 粗糙度、划线剖面、三维形貌 |
| 透射与扫描电镜（TEM、SEM） | TIFF、8 位 PNG、JPEG | TEM 晶格间距分析、SEM 粒子统计，测量实际尺寸需要标定 |

文件格式不在表里也可以试试。附上仪器型号、导出方式和坐标单位，有助于正确读取数据。

**离线 HTML 含有实验数据，分享前请检查文件内容。**SpectraFlow 脚本和预览本身不会上传数据，AI 客户端如何处理文件取决于其服务和设置。向 [Issues](https://github.com/ushdnvnome-afk/spectraflow-skill/issues) 反馈问题时，请使用脱敏或合成样例。

[更新记录](CHANGELOG.md) · [使用许可](LICENSE) · [第三方组件许可](THIRD-PARTY-NOTICES.txt)

---

## English

[**SpectraFlow website**](https://www.spectraflow.cn/) · [Download ZIP](https://github.com/ushdnvnome-afk/spectraflow-skill/archive/refs/heads/main.zip) · [Report an issue](https://github.com/ushdnvnome-afk/spectraflow-skill/issues)

**Explore scientific data in your AI assistant and open the interactive results offline.** Compare spectra, inspect time traces, fit decay curves or export a line profile from an AFM height map.

> Overlay these three Raman spectra, label the main peaks and compare their positions.

Use **Node.js 22+** and a client that can read files and run local scripts.

- **WorkBuddy** — Install SpectraFlow from the skill store or import the WorkBuddy-specific ZIP.
- **Codex** — Extract the GitHub ZIP, rename the folder to `spectraflow` and place it at `~/.agents/skills/spectraflow/`. Start a new session and select `$spectraflow`.
- **Claude Code** — Place the same folder at `~/.claude/skills/spectraflow/` and invoke `/spectraflow`.

Attach your files and describe what you want to see. Open the generated HTML in a browser. For follow-up questions, specify the range or attach the CSV you exported.

The HTML contains measurement data. Review it before sharing and check your AI client's data settings.
