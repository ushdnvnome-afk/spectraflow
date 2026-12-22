# Raman mapping (L6M binary, LabSpec mapping TXT, WITec WIP)

Read this file before running or replying to a Raman mapping preview (`kind: raman-mapping`, `raman-mapping-batch`, `raman-mapping-multi`, `raman-mapping-split`). The CLI JSON summary carries `spectralSurvey`; base the reply on it.

**Raman mapping reply template (recommended examples for the per-pixel peak survey; adapt wording and formatting to the data):**

Field source: `spectralSurvey` in the CLI JSON supplies `homogeneous`, `fragmented`, `surveyedPixels` / `totalPixels` / `sampled`, `patternCount`, `commonPeaks`, `variablePeaks[]` (`centerCm`, `presentPercent`, `centroidUm`, `extentUm`) and `classes[]` (`id`, `pixelCount`, `sharePercent`, `peaks`, `distinctivePeaks`, `centroidUm`, `extentUm`, `representative`), plus `otherPixels`. Base every statement on the pixel survey: when `homogeneous` is false the average spectrum is only a mixture of all pixels and must not be presented as the sample spectrum. `averagePeakPositions` and `bands` remain reference values only.

Heterogeneous map (`homogeneous: false`) — use the class table:

```text
已生成交互预览 `<file>`。

这是 <nx>×<ny> 的拉曼面扫（<N> 条谱，<xmin>–<xmax> cm⁻¹）；逐像素峰检（<全部 N 个像素 / 抽样 n/N 个像素>）发现 <patternCount> 种峰型组合，占比较高的谱型如下。

| 谱型（像素占比） | 特征峰（cm⁻¹） | 空间分布 |
|---|---|---|
| <class-1（<sharePercent>%）> | <class-1 peaks> | <质心 X=…、Y=… µm；集中区域或散布> |
| <class-2（<sharePercent>%）> | <class-2 peaks> | <…> |

- **<class-1 特征峰位>**：<振动归属>，对应 **<物质/物相候选>**，占 <sharePercent>%，<分布位置>。
- **<class-2 特征峰位>**：<振动归属>，对应 **<物质/物相候选>**，占 <sharePercent>%，<分布位置>。
- **总体**：<一句话概括面内有哪些谱型/物质，各占多少、分布在哪里；`otherPixels` > 0 时带一句“另有 X% 像素为少量/过渡峰型”>。
```

Homogeneous map (`homogeneous: true`) — the average spectrum represents the whole map:

```text
已生成交互预览 `<file>`。

这是 <nx>×<ny> 的拉曼面扫（<N> 条谱，<xmin>–<xmax> cm⁻¹）；逐像素峰检（<…>）显示全部像素峰位一致：<commonPeaks> cm⁻¹，平均谱可代表整片。

| 样品 | 特征峰（cm⁻¹） |
|---|---|
| 全片 | <peaks> |

<2–4 short sentences: 峰位 → 振动/跃迁归属 → 与哪类物质/物相/层数相符。>
```

Rules for both: list only classes present in `spectralSurvey.classes` (largest share first, up to five); use `distinctivePeaks` to tell classes apart (e.g. one class carries an extra 1714 cm⁻¹ band); never copy one peak list into every row or invent a class; describe position from `centroidUm` / `extentUm` / `representative` (µm as in the JSON) and say "散布在全片" when the extent covers the whole map; a class with no `distinctivePeaks` is "仅共有峰"; pixels in `otherPixels` are a minor/transition group, not a separate substance claim.

Fragmented map (`homogeneous: false`, `fragmented: true` — the listed classes cover less than 60% of pixels, so no few classes dominate): do not present the class table as the substance list. Describe the data with the shared peaks, `patternCount` and the main `variablePeaks` with their `presentPercent`; in the interpretation describe which variable bands co-occur and where they concentrate (use `variablePeaks` `centroidUm`/`extentUm` and the top `classes` only as examples), and say plainly that the map is a heterogeneous/continuous mixture with several spectral types rather than a few discrete substances. Follow the same default reply order (delivery → data → interpretation); bolding a few key facts is optional.

## Response style — Raman mapping

- **Raman mapping:** the mapping template above is the recommended example. Data section = scan size / spectra / range + pixel-survey result (`homogeneous` all-pixel agreement, or the class table with pixel share, characteristic peaks and spatial distribution, or shared/variable peaks when `fragmented`); interpretation = one line per main spectral class (peak set → vibration/phase assignment → likely substance/phase candidate → where it sits) and a final overall line summarizing which spectral types/substances are present; when `fragmented` describe the variable bands and their regions as a heterogeneous mixture; use the average spectrum only when the survey says all pixels agree. Bolding class lead-ins and conclusions is encouraged but optional.

## Offline preview notes

- **Raman mapping**: L6M binary (content-detected by `LabSpec6` magic + `typm/SpIm` map type), LabSpec mapping TXT and WITec `.wip` 2D scans. A confirmed mapping file opens the main-site Raman mapping workspace look: no module title bar; a single dataset takes the full width with no data sidebar (a combined multi-scan WIP preview shows the left `数据` list); when the data area is narrower than 780 px or shorter than 320 px the preview switches to the compact `图像 / 光谱` tabs. The default-processed intensity matrix is embedded in full. Toolbar: `查看原始数据/重置处理`, `寻找组分`, `Filter Viewer`, `成像指标` (only Height/Area/Position/Width/Mean), `导出`, and the `在 SpectraFlow 处理` action immediately right of 导出 on the same row. Includes: overview span map with editable color scale; 上下/左右翻转 and LabSpec display smoothing (display only); Filter Viewer with two-decimal signal-band inputs, baseline checkbox on by default and draggable selection on the pixel spectrum; 寻找组分 (自动寻找 1–8 with no default count, 添加当前点为新组分, 清空, 导出全部组分, 平均光谱 Average/Reset, 组分谱解混 apply/reset/undo, component + residual list with share %, reference spectrum pane); 图像混色 float (颜色相加 / 最亮图层 / 按层透明叠加, layer color / visibility / opacity / drag order / color-scale popover, 导出混色图 PNG); pixel spectrum (cursor readout, zoom/pan, Auto range, editable endpoints); and the main-site 导出预览 dialog (当前图像 PNG, 当前拉曼光谱 or 组分谱图 PNG, 当前拉曼光谱 or 组分光谱 CSV). It does not include 平均谱 switching, a permanent status caption, 手动处理, extract-to-point-list actions or the other image-workbench tabs; no fingerprint screening or chemical identification.
  - Several mapping files (L6M or LabSpec mapping TXT) may be passed to one `--technique raman` command: each produces its own `<data>-raman preview.html` next to its source, and the JSON is `kind: "raman-mapping-multi"` with `previews[]` (`sourceFile`, `previewFile`, plus that file's mapping summary). One mapping input returns `kind: "raman-mapping"`.

## Mapping capability boundary

- **Raman mapping pixel survey**: `spectralSurvey` uses every pixel when a map has up to ~2000 pixels; larger maps are sampled on a regular grid (`sampled: true`, `surveyedPixels` / `totalPixels`) and percentages refer to surveyed pixels. Each pixel's peaks come from the automatic annotation rule on a lightly smoothed spectrum (cm⁻¹ ≥ 100). Classes group pixels by variable peaks (present in ≥15% and <85% of surveyed pixels); peaks outside that range are treated as shared or incidental. `fragmented: true` means listed classes cover <60% of surveyed pixels — report the shared/variable peaks and their regions instead of a clean class table. The preview UI is unchanged (average spectrum, per-band maps and interactive 寻找组分 remain available).

Related limits (non-importable LabSpec `typm=Video`, TRPL mapping, etc.) are in `references/capabilities.md`.
