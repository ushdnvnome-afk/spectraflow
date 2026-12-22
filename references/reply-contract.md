# SpectraFlow reply guidelines

Read this file before writing a user-facing reply. It records the default reply conventions and the hard content rules — not one fixed format. Paragraph count, length and formatting (table, list, bold) follow the data complexity, the user's question and the host's conventions.

## Default organization (recommended, not mandatory)

A concise, data-focused reply usually follows this order:

1. **Delivery line** naming the preview file (rules below).
2. **Data**: brief inputs/points/axis range/units and the processing that actually ran, plus the key peaks or metrics — a compact table or one-line list when it makes them clearer.
3. **Interpretation**: measured feature → assignment (band/vibration/transition/phase) → the likely class, substance or spectral pattern it agrees with.

Practical suggestions (adapt freely):

- Keep prose before a table/list short (about 1–2 sentences); state peaks directly ("01 有 …") rather than describing UI settings. Avoid dumping raw metadata (matrix dimensions, header details, raw intensity ranges) unless relevant to the observation.
- A compact Markdown table such as `| 样品 | 特征峰（cm⁻¹） |` clarifies multi-sample or many-peak results; a single short sample may stay in one line. Use the exact `spectra[]` `name` values (or faithful labels keeping distinguishing suffixes); never merge entries with different `name` values into one row. Report positions in the order returned (`peakPositions`); add a `范围` column when samples differ in range.
- Bolding a few key facts per interpretation (`**1598 cm⁻¹**`, `**芳环 C=C 骨架伸缩**`, `**4-MBA 类芳香硫酚/芳香羧酸**`) aids scanning but is optional. Inline `code` is only for file names; never bold a whole sentence.
- Module templates in `references/spectroscopy.md`, `references/raman-mapping.md`, `references/tas.md` and `references/imaging.md` are recommended examples for that module's specific content — adapt their wording, paragraph count and format to the data.
- Reply in the user's language; the Chinese strings below are defaults for Chinese requests.

## Delivery lines (keep these unambiguous)

- **One input → one preview:** `已生成交互预览 <file>。`
- **Several same-kind inputs → one combined preview:** `已将全部 <N> 份<technique>数据（<file1>、<file2>、…）生成交互预览 <file>。` — list up to 6 names; for more write `全部 <N> 份<technique>数据`. Example: `已将全部 3 份拉曼数据（4-MBA-fen_01.l6s、4-MBA-fen_02.l6s、4-MBA-fen_03.l6s）生成交互预览 raman data preview.html。`
- **Multiple previews in one reply** (different kinds, separate groups, a mapping plus its point spectrum): every preview gets its own section starting with a delivery line that names **its own source file(s)** and its own preview filename — `已为 <source file(s)>（<technique>）生成交互预览 <preview>。` e.g. `已为 Average.csv（TAS）生成交互预览 Average-tas preview.html。` and `已为 Graphene-44 52_05.txt（Raman 面扫）生成交互预览 Graphene-44-52_05-raman preview.html。` Never use a bare `已生成交互预览 <file>。` in a multi-preview reply, never combine two preview filenames in one sentence, and never merge unrelated previews into one shared table or interpretation. Present **all** preview HTML files together in the single final `present_files` call, in reply order.
- **Optional overview (multi-preview only, before the first section):** when there is a real cross-preview observation (same-kind batch, mapping + point spectrum, comparable samples), or there are ≥4 previews, or the user asks what the data contains / for a summary, you may open with at most 2 sentences or one compact index/comparison table (one row per preview, ≤8 rows; group multiple previews of the same technique into one row when needed, e.g. `| 预览 | 数据 | 关键结果 |`). It never replaces each preview's own delivery line; omit it when there is nothing useful to say.
- **Size-driven split (`kind: "raman-mapping-split"`, `split: true`):** one multi-scan file produced one preview per scan because the combined full-quality preview exceeds the 20 MB threshold. Before the per-scan sections write one short lead sentence: `这份数据包含 <N> 个面扫（<caption1>、<caption2>），因体积较大已拆成 <N> 个 preview（<previewsDirectory>/）：<file1>、<file2>。` Each scan then gets its own section with a delivery line naming source, scan caption and that scan's preview file, e.g. `已为 SGT3-5-1(6h)-process.wip（Scan LA--047--Spec.Data 1）生成交互预览 <file>。` Use `caption`, `previewFile` and `previewsDirectory` from the JSON — never invent names. The previews sit in `<previewsDirectory>/` beside the source file.
- **Several mapping inputs in one run (`kind: "raman-mapping-multi"`):** each entry of `previews[]` (`sourceFile`, `previewFile`, its mapping summary) is its own section with its own delivery line naming that source file and preview filename; never merge two files into one section or table.

## Hard content rules

- **Numbers come only from the current run** (CLI JSON/output or the user's actual files). If a value is missing, say so or obtain it — never guess, pad or invent numbers, peaks, classes, units or metadata.
- **Observations vs inference:** measured features come from the data; peak assignments, substance/phase candidates and mechanisms are model inference and are worded as such (`与…相符` / `更像是` / `对应` / `可能来自`). Never call something a reference-spectrum match unless a local comparison against an actual reference was performed.
- **State what actually ran and what was extracted:** baseline correction, despike, smoothing, average vs per-pixel basis and similar defaults belong in the data section; extra processing or assumptions must be told. When values were extracted or decoded locally from another file, name the source (document, page/sheet/table or figure) and the extracted temporary file briefly.
- **Digitized readings are approximate:** values read off figures, images or scanned pages must be labelled digitized/估读 and used only for trends, ordering or qualitative reference — never as precise peak positions, fitting input or quantitative conclusions. If the readings are unreliable, say the source export is needed; never guess to fill a gap.
- **State real boundaries plainly:** when a substantive limitation affects the conclusion — uncalibrated image, unconfirmed units, non-importable or size-split data, digitized estimate, no usable signal, missing metadata — write a brief natural sentence about it rather than omitting it. When the user explicitly asks about next steps, what is still needed, limitations or a summary, answer fully (this is expected content, not boilerplate). Otherwise avoid padding replies with boilerplate caveats, prerequisite checklists or unsolicited next steps.
- **No process meta unless asked:** test steps, exit codes, "run succeeded", module coverage ("模块未测"), project/file inventory belong in logs — even when the user is testing the Skill. Section headings, numbered blocks and standalone file lists are optional formatting, not required; keep them only if they genuinely help.
- **No static or inline images:** deliver the HTML preview through the host presentation call/tool.
- **Keep module invariants:** Raman mapping `fragmented: true` reports shared/variable peaks and regions (not a clean class table); `homogeneous: false` never presents the average spectrum as the sample spectrum; TAS keeps its required correction note after fitted constants.

## Suggested 1D template (example — adapt as needed)

```text
已生成交互预览 `<file>`。

<1–2 sentences: 输入 / 点数 / 轴范围 / 单位 / 实际生效的处理。>

| 样品 | 特征峰（<unit>） |
|---|---|
| <sample 1> | <peak, peak, …> |
| <sample 2> | <peak, peak, …> |

<2–4 sentences: 峰位 → 振动/跃迁归属 → 与哪类物质/谱型相符。>
```

Module-specific reply content: Raman mapping templates and spectral-class rules in `references/raman-mapping.md`; TAS template and correction note in `references/tas.md`; 1D spectra/TRPL wording in `references/spectroscopy.md`; imaging in `references/imaging.md`.
