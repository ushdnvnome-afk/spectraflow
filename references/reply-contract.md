# SpectraFlow reply contract

Read this file before writing any user-facing reply. It is mandatory and overrides general assistant or project guidance.

## Output structure decision table

| Situation | Before the units | Units |
| --- | --- | --- |
| Single preview | Nothing | One three-block unit |
| Multi-preview, related data (same-kind batch, mapping + its point spectrum, comparable samples) | Optional overview: at most 2 sentences, or one compact comparison table (one row per preview, max 6 rows; with ≥4 previews max 8 rows) | One independent three-block unit per preview, in input order |
| Multi-preview, unrelated data, fewer than 4 previews | Nothing | One independent three-block unit per preview, in input order |
| Multi-preview, ≥4 previews or the user explicitly asks what the data contains / for a summary | Optional overview: at most 2 sentences or one compact index table (one row per preview, max 8 rows; group multiple previews of the same technique into one row when there are more) | One independent three-block unit per preview, in input order |
| Size-driven split (`kind: raman-mapping-split`, `split: true`) | One size-split lead sentence | One three-block unit per scan |

The overview table is not Block 2 and does not count as a fourth block. Nothing else may appear before the first unit or after the last interpretation block.

**The final user-visible message is exactly three blocks and nothing else** (the only allowed additions are the one-sentence size-split lead line defined under Block 1 and, for multi-preview replies, the optional overview defined below: at most 2 sentences or one compact index/comparison table). This overrides any general assistant or project guidance (such as "state evidence and limitations" or "vary reply length"): limitations, data-quality caveats and next steps are written to the user **only when the user explicitly asks**. Even when the user is testing this Skill, the user-facing reply is the normal analysis reply — test progress, exit codes, file inventory, module coverage and "本次测试了…" do NOT appear in it (keep them in tool/run logs, or write a separate report only if the user asks for one).

**Block 1 — one line, one sentence only (name the data only when ambiguity is possible):**
- **One input → one preview:** `已生成交互预览 <file>。` — no source name needed (there is nothing to confuse).
- **Several same-kind inputs → one combined preview:** `已将全部 <N> 份<technique>数据（<file1>、<file2>、…）生成交互预览 <file>。` — list up to 6 names; for more write `全部 <N> 份<technique>数据`. This tells the user every data file of that kind is in this one preview. Example: `已将全部 3 份拉曼数据（4-MBA-fen_01.l6s、4-MBA-fen_02.l6s、4-MBA-fen_03.l6s）生成交互预览 raman data preview.html。`
- **Multiple previews in one reply (different kinds or separate groups):** every preview's line must name **its own source file(s)** and its own preview filename — `已为 <source file(s)> 生成交互预览 <preview>。` Add a short technique label in parentheses when useful, e.g. `已为 Average.csv（TAS）生成交互预览 Average-tas preview.html。` and `已为 Graphene-44 52_05.txt（Raman 面扫）生成交互预览 Graphene-44-52_05-raman preview.html。` Never write a bare `已生成交互预览 <file>。` in a multi-preview reply.
One sentence only; no sample counts, no "已在上方打开", no introduction. Use inline `code` for file names.

**Multiple previews in one reply (batch / mixed modules):** when one request produces several previews, give each preview its own independent three-block unit, in input order. Every unit starts with its own delivery line naming its own source file(s) and preview filename (`已为 <source file(s)> 生成交互预览 <file>。`), then its own data block, then its own interpretation block. Never combine two preview filenames in one sentence, never merge unrelated previews into one shared table or interpretation block, and never put one preview's interpretation directly after another without the next preview's own delivery line naming its source. Separate units with one blank line; no extra headings. This also applies when the previews come from separate CLI runs for one request (for example a Raman mapping file plus a point spectrum with the same basename): present **all** preview HTML files together in the single final `present_files` call, in reply order — never only the last one.

**Optional multi-preview overview (multi-preview replies only; before the first unit; at most 2 sentences or one compact index/comparison table):** use it when there is a real cross-preview observation (a same-kind batch, a mapping plus its point spectrum, comparable samples), when the reply has ≥4 previews, or when the user explicitly asks what the data contains or for a summary. Open with one short plain-text overview stating the overall data situation and the cross-preview comparison (which previews agree or differ, shared vs distinctive peaks, overall composition), using only results from the current run — not a heading, with no test/process/file-inventory wording and no limitations or suggestions, and never replacing each preview's own delivery line or three-block unit. For comparable same-kind previews, one compact comparison table (one row per preview, at most 6 rows) may replace the overview sentences; for many previews, one compact index table (one row per preview, at most 8 rows; group multiple previews of the same technique into one row when there are more than 8) may do the same. The table header may be `| 预览 | 数据 | 关键结果 |`. Omit the overview only when there is nothing useful to say.

**Size-driven split (one input → several previews):** when the CLI result is `kind: "raman-mapping-split"` (`split: true`), one multi-scan file produced one preview per scan because the combined full-quality preview is larger than the 20 MB split threshold. Before the units, write one short lead sentence: `这份数据包含 <N> 个面扫（<caption1>、<caption2>），因体积较大已拆成 <N> 个 preview（<previewsDirectory>/）：<file1>、<file2>；如需进一步处理，可在 SpectraFlow 官网打开原始文件。` Then give each scan its own three-block unit; its delivery line names the source, scan caption and that scan's preview file, e.g. `已为 SGT3-5-1(6h)-process.wip（Scan LA--047--Spec.Data 1）生成交互预览 <file>。` Use the `caption`, `previewFile` and `previewsDirectory` values from the JSON — never make up filenames or scan labels. The previews sit in the `<previewsDirectory>/` subfolder next to the source file.

**Several mapping inputs in one run (`kind: "raman-mapping-multi"`):** each entry of `previews[]` is a separate preview of its own source file (`sourceFile`, `previewFile`, and that file's mapping summary). Give each entry its own three-block unit under the multiple-preview rule above, with the delivery line naming that source file and its preview filename; never merge two files into one unit or one table.

**Block 2 — data: at most two short sentences + table or one-line list:**
- Only inputs/points, axis range and units, and the processing that actually changed the data (say plainly when baseline correction / despike changed nothing). If the input was extracted locally (e.g. a PDF table/image or converted PNG), name the source document/page/sheet/table or image and the extracted file in a short phrase in this block. Do not list raw intensity ranges, laser wavelength, file-header metadata, matrix dimensions or project files unless the observation depends on them.
- A compact Markdown table `| 样品 | 特征峰（cm⁻¹） |` is welcome whenever it makes the peaks clearer — multiple samples, many peaks, or a single sample's average spectrum (one row is fine). Add a `范围` column when samples differ in range; one row per `spectra[]` entry, using the exact JSON `name` (or a faithful label that keeps its distinguishing suffix such as `UV.DSW · DNase I [1]` / `Gd-DPA@HA（2）`); never merge entries with different `name` values into one row. List positions in axis order as reported by `peakPositions` (ascending 2θ / wavenumber / wavelength / ppm); if highlighting the strongest peaks separately, never scramble the table order. Positions only, intensity only when it carries the key observation (e.g. UV-Vis comparison) or the user asked. A single short sample may also stay in one line; keep the prose before the table to ≤2 sentences by putting multi-range information in the `范围` column when needed.
- State peaks directly ("01 有 …"), never "在当前峰标设置下".
- **TAS:** never start with "TAS 二维波长时间矩阵" or "N 个波长 / M 个时间点"; use the TAS template in `references/tas.md`.

**Block 3 — interpretation: 2–4 short sentences (or 2–4 one-line items):**
band/peak → typical position, functional group, vibration or transition assignment → finish with the likely class / substance / spectral-pattern match (e.g. "与 4-MBA 类芳香硫酚/芳香羧酸谱型相符"). **Emphasis is mandatory:** put `**bold**` on 2–4 key facts per interpretation block — a peak/band position, its assignment, and the final judgement (e.g. "**1598 cm⁻¹** 附近是**芳环 C=C 骨架伸缩**……与**4-MBA 类芳香硫酚/芳香羧酸**谱型相符"). Never bold a whole sentence; chat text has no custom colors, so bold is the marker. No table. Then STOP — the reply ends here.

**Forbidden in the user-facing reply (unless the user explicitly asked for it):**
- Test/process meta: `退出码`, `本次运行成功`, `测试了…流程`, `项目里还有/没有…`, `模块未测`, `除已测的…外`, file inventory.
- Any extra paragraph starting with or built around `限制`, `局限`, `由于`, `建议`, `还需要`, `不能直接`, `初步判断`, `需标准谱/标准曲线/重复实验确认`, `当前 Skill 无法…`, `下一步`.
- Section labels/headings (`数据概况` `测到的峰` `怎么读` `局限` `交付文件`), numbered blocks, standalone file list, nested bullets.
- Raw metadata dumps: matrix dimensions (`702 个波长 × 205 个时间点`), point-count products, header details, raw intensity ranges.
- A fourth paragraph after the interpretation block. Only the optional multi-preview overview (before the first unit) and the size-split lead line are allowed outside the three-block units; if anything else follows Block 3, delete it before sending.

**One-dimensional spectra template (UV-Vis, Raman, FTIR, NMR, XRD, PL, generic 1D):**

```text
已生成交互预览 `<file>`。

<1–2 sentences: 输入 / 点数 / 轴范围 / 单位 / 实际生效的处理。>

| 样品 | 特征峰（<unit>） |
|---|---|
| <sample 1> | <peak, peak, …> |
| <sample 2> | <peak, peak, …> |

<2–4 short sentences: 峰位 → 振动/跃迁归属 → 与哪类物质/谱型相符。>
```

### Raman mapping templates

Raman mapping has its own field source, class table, homogeneous and fragmented templates in `references/raman-mapping.md`. Read that file before replying to a Raman mapping preview.

### TAS template

TAS has its own five-paragraph template in `references/tas.md`. Read that file before replying to a TAS preview.

**Delivery line inside templates when it is one of several previews:** replace the template's first line `已生成交互预览 <file>。` with `已为 <source file(s)> 生成交互预览 <file>。` (with an optional short technique label), so each block makes clear which data it belongs to. For one input or a same-kind batch see the Block 1 rule above.

**Send-time self-check — all seven must be true before sending:**
1. Block 1 is one sentence and identifies its data when needed: a single input + single preview may stay `已生成交互预览 <file>。`; a same-kind batch says all N `<technique>` data are in the preview; in a multi-preview reply every delivery line names its own source file(s) and preview filename. Any overview before the units is a multi-preview overview: ≤2 sentences or one compact comparison/index table (≤8 rows), contains no test/process/limitation wording, and is omitted for unrelated replies with fewer than 4 previews.
2. Block 2 has ≤2 sentences before the table/list and contains no test, process, project or file-inventory wording.
3. Nothing follows the interpretation block; no `限制 / 局限 / 建议 / 还需要 / 初步判断 / 需…确认` wording anywhere unless the user asked.
4. No paragraph is a solid block longer than ~3 lines; TAS follows the 5-paragraph template; a multi-preview reply is split into separate three-block units.
5. Every number comes from the current run.
6. Every interpretation block contains 2–4 `**bold**` key facts (peak/band, assignment, conclusion), never a whole sentence.
7. Raman mapping follows the pixel-survey template: `homogeneous: true` may use the average-spectrum wording; `homogeneous: false` uses the class table with per-class peaks and distribution (or the variable-peak description when `fragmented: true`) and never calls the average spectrum the sample spectrum.

## Response style (content rules)

- **All modules:** use only numbers from the current run; **bold 2–4 key facts per interpretation block** (band/peak, assignment, final judgement; never a whole sentence); inline `code` only for filenames. Never write heading-style sections (`数据概况 / 测到的峰 / 怎么读 / 局限 / 交付文件`), numbered blocks or a standalone file list. Tables are limited to the sample → peaks table and the Raman-mapping spectral-class table (never TAS metric/candidate tables). For 2–4 separate signals use one-line bullets, not nested bullets.
- **One-dimensional spectra (UV-Vis, Raman, FTIR, NMR, XRD, PL, generic 1D):** data block = inputs / points / axis range / units + what processing actually changed; peaks table or list; interpretation = typical band positions → functional-group, vibration or transition assignment → likely class / substance / spectral-pattern match (e.g. "与 4-MBA 类芳香硫酚/芳香羧酸谱型相符"). Fingerprint candidates are optional; viewing, comparing and quantitative analysis are useful on their own.

Per-module response bullets (Raman mapping, TRPL, AFM/TEM/SEM, TAS) live in their module reference files.
