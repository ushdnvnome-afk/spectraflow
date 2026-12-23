# Raman 面扫（L6M 二进制、LabSpec mapping TXT、WITec WIP）

处理或回复 Raman 面扫预览（`kind: raman-mapping`、`raman-mapping-batch`、`raman-mapping-multi`、`raman-mapping-split`）前读取。回复基于 CLI JSON 的 `spectralSurvey`，不要凭空给类别或位置。

## 回复要点与示例（按数据调整）
`spectralSurvey` 提供 `homogeneous`、`fragmented`、`surveyedPixels` / `totalPixels` / `sampled`、`patternCount`、`commonPeaks`、`variablePeaks[]`（`centerCm`、`presentPercent`、`centroidUm`、`extentUm`）、`classes[]`（`id`、`pixelCount`、`sharePercent`、`peaks`、`distinctivePeaks`、`centroidUm`、`extentUm`、`representative`）及 `otherPixels`。逐像素峰检来自自动标注规则（轻平滑谱，cm⁻¹ ≥ 100）。`averagePeakPositions` 与 `bands` 仅作参考值。

- **`homogeneous: false`**：平均谱只是所有像素的混合，**不能当作样品谱**。可这样组织（示例，可按数据调整）：
  ```text
  已生成交互预览 `<file>`。
  这是 <nx>×<ny> 的拉曼面扫（<N> 条谱，<xmin>–<xmax> cm⁻¹）；逐像素峰检（<全部像素/抽样 n/N>）发现 <patternCount> 种峰型组合，主要谱型如下。
  | 谱型（像素占比） | 特征峰（cm⁻¹） | 空间分布 |
  |---|---|---|
  | <class（sharePercent%）> | <peaks> | <质心 X=…、Y=… µm；集中区域或散布> |
  - 各主要谱型：峰位 → 振动归属 → 可能的物质/物相候选（说明证据强弱），并给占比与分布。
  - 总体：面内有哪些谱型、占比和位置；`otherPixels` > 0 时说明另有少量/过渡峰型像素。
  ```
- **`homogeneous: true`**：全部像素峰位一致（`commonPeaks`），平均谱可代表整片；按实测峰位与可能归属/谱型解读。
- **`fragmented: true`**（列出的类别覆盖不足 60%）：不把类别表当作干净的物质清单。报告 `patternCount`、共有峰与主要 `variablePeaks` 及其 `presentPercent`，解释哪些可变带共同出现及集中区域（`centroidUm`/`extentUm`，最多用前几个类别作例），明确说这是非均匀/连续混合的多种谱型，而非少数离散物质。

通用规则：
- 只列 `classes` 中实际存在的类别，按占比从大到小最多五个；用 `distinctivePeaks` 区分谱型（如某类多一条 1714 cm⁻¹ 带），不要把同一峰单照抄到每行；没有 `distinctivePeaks` 的类别写“仅共有峰”。
- 位置与分布用 JSON 的 `centroidUm` / `extentUm` / `representative`（µm 原值）；`extentUm` 覆盖整片时写“散布在全片”。`otherPixels` 是少量/过渡像素，不据此宣称单独物质。
- 不把面扫结果说成化合物鉴定；归属与候选写成推断。

## 离线预览
L6M 二进制（`LabSpec6` 魔数 + `typm/SpIm` 面扫类型）、LabSpec mapping TXT 与 WITec `.wip` 二维扫描。预览沿用主站 Raman 面扫工作台的视觉与交互习惯：无模块标题栏；单数据集占满宽度无侧栏，合并的多扫描 WIP 预览显示左侧 `数据` 列表；区域小于 780×320 px 时切换 `图像 / 光谱` 紧凑页签。默认处理后的强度矩阵完整内嵌。
- 工具栏：`查看原始数据/重置处理`、`寻找组分`、`Filter Viewer`、`成像指标`（仅 Height/Area/Position/Width/Mean）、`导出`，以及与导出同行、位于其右侧的 `在 SpectraFlow 处理` 官网入口。
- 交互：总览 color scale 可编辑；上下/左右翻转与 LabSpec 显示平滑（仅显示）；Filter Viewer 含两位小数的信号带输入、默认勾选的基线、可拖动选择；`寻找组分`（自动 1–8 无预设数量、添加当前点为新组分、清空、导出全部组分、平均光谱 Average/Reset、组分谱解混 apply/reset/undo、组分+残差列表含占比、参考谱面板）；`图像混色`（颜色相加/最亮图层/按层透明叠加、图层颜色/可见性/不透明度/拖动排序、color-scale 弹出、导出混色图 PNG）；像素谱（游标读数、缩放/平移、Auto range、可编辑端点）；导出对话框（当前图像 PNG、当前拉曼光谱或组分谱图 PNG、当前拉曼光谱或组分光谱 CSV）。
- 不含：平均谱切换、常驻状态说明、手动处理、提取峰列表的操作或其他图像工作台页签；不含指纹初筛或化学鉴定。不虚构这些交互。
- 多个面扫文件（L6M 或 LabSpec mapping TXT）可在一次 `--technique raman` 中传入：各在源文件旁生成 `<data>-raman preview.html`，JSON 为 `kind: "raman-mapping-multi"`，含 `previews[]`（`sourceFile`、`previewFile` 及对应映射摘要）；单个面扫返回 `kind: "raman-mapping"`。每个预览单独交付并写明来源与文件名。预览默认写在源文件旁，不另拷 CSV/SVG/PNG。

## 能力边界
- 像素级峰检：不超过约 2000 像素时用全部像素；更大的图按规则网格抽样（`sampled: true`，百分比按被调查像素计）。可变峰为在 ≥15% 且 <85% 调查像素中出现的峰；其余视为共有或偶发。`fragmented: true` 表示列出类别覆盖 <60% 调查像素，改用可变峰与区域描述；预览 UI 不变（平均谱、逐带图与交互寻找组分仍可用）。
- 大型面扫：单文件预览内嵌完整默认处理矩阵，可能达数十 MB（如 59.5 MB L6M / 240 MB WIP 约 78–89 MB），打开可能较慢；多扫描 WIP 预览合计超过 20 MB 时按扫描拆成各一个 preview，放在源文件旁 `<base>-previews/` 子目录；单文件大面扫保持完整，不静默降采样或截断。
- 不可导入格式（如 LabSpec `typm=Video`、TRPL 面扫）见 `references/capabilities.md`。
