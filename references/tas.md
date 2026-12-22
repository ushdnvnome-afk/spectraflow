# TAS (transient absorption spectroscopy)

Read this file before processing or replying to a TAS preview (`kind: tas`).

## TAS reply template (recommended example — adapt wording and length to the data)

**Fill every placeholder with current-run values. The five-paragraph example below covers coverage/color scale, interference bands (omit when no negative delays exist), transient signals, and the fit/correction note (omit when there is no reliable lifetime); merge or trim paragraphs when the data are simpler. It is a recommended example, not the only permitted format.**

```text
已生成交互预览 `<file>`。

清洗后，这份数据覆盖 <λmin>–<λmax> nm，记录了 <tmin> 到约 <tmax> ps（或 ns）的信号变化。热图默认用 ±<c> mOD 的色阶，方便看清被少数强信号压住的弱变化。

<干扰带范围> nm 附近的强负带在零延时之前就已存在，前后幅度接近（约 <L> mOD），<若接近泵浦二倍波长：更像泵浦二级衍射 / 散射；若位于波长边缘：该区间探测光较弱、信噪比明显低于中段，属于边缘低信噪比固定带>，不是瞬态信号；<另一固定窄带> nm 的窄带同样贯穿全程，<属于边缘带 / 固定背景带>，也不是瞬态信号。

真正的瞬态变化在 <区间> nm 附近：**<λ> nm** 相对零时刻前基线<下降/上升>约 **<Δ> mOD**（吸收减弱/增强），在原始时间轴上约 **<t> ps** 达到最强，对应 GSB/SE（或 ESA）；<另一条带> nm 附近为<正/负>信号（<Δ> mOD），同样对应<ESA / GSB/SE>。

对 <λ> nm 这条曲线的峰后衰减做<单/双/三>指数初筛，得到约 **<τ1> ps** 和 **<τ2> ps** 两个表观时间常数（…，R²≈…）。当前结果尚未做时间零点和啁啾校正，也未扣除仪器响应对曲线的影响，因此不足以确定物种本征寿命。
```

If `signalQuality.noSignal` is true, say plainly that no usable time-varying signal was detected — no transient assignment or lifetime is needed. If there are no pump-post (t ≥ 0) points, say the file is preview-only and give no pump-post assignment or lifetime.

## TAS processing rule

- **TAS**: keep the raw matrix (main-site default: no background subtraction or chirp correction) in single-HTML preview and apply a symmetric heatmap color scale (95th percentile of |ΔOD|) so weak signals stay visible. The palette is fixed (TasRainbow); there is no palette or auto/full color-scale toggle. The overview is a heuristic screen, not a global/target fit: bands are accepted only when they span adjacent wavelengths at the same time in the same direction, so a single hot pixel or a band constant across time is never a transient. Adjacent bands of opposite polarity are split and reported separately with their own direction and identifiable fit. A file with no pump-post (t ≥ 0) sampling is preview-only: no dynamic bands, assignment, lifetime or positive-time conclusion is reported, state the specific limitation, and keep cursors valid. A pre-zero baseline is subtracted **only** when real negative delays exist; otherwise the file says the baseline is assumed zero. Constant or amplitude-unidentifiable bands get no reliable lifetime. R², signal sign and relative ΔOD magnitude (absolute value) are not species evidence. Distinguish existing pixel changes (e.g. isolated spikes) from a credible coherent dynamic signal; do not call pixel variation "usable signal strength" when no dynamic band exists. TAS global fit (DAS/EADS) is not part of the offline preview; do not claim vendor equivalence, formal confidence intervals, or chemical species attribution.
- **TAS preview focus**: cursors open at the primary dynamic band peak (`signalFocus` in the JSON: `initialWavelength`, `initialTime`); the transient-spectrum card opens on that band's wavelength window (typically ±15% of band width, clipped so persistent/scattering bands are excluded) and the kinetics card uses the band peak wavelength. When no dynamic band qualifies, both cursors use the middle wavelength / first non-negative time.

## TAS content rules

- **TAS** (content from the current output; `peakSignedMiliOD` and `signalType` are relative to `baselineMiliOD`, a real pre-zero baseline only when `hasPreZeroBaseline` is true). Follow the TAS template above (recommended example); content rules:
  - **Coverage & color scale:** wavelength range, time range (ps or ns as recorded), automatic symmetric color scale (95th percentile of |ΔOD|) so weak changes stay visible beside strong bands.
  - **Interference:** name each persistent band (range, peak wavelength, level) and state it already exists before t = 0 and is not a transient. Classify by position: exactly near twice the pump wavelength → likely pump second-order diffraction / scattering; at a wavelength edge (short- or long-wavelength boundary) or the short-edge harmonic region with clearly worse SNR → an edge / fixed band caused by weaker probe light at the edge, and state that its SNR is clearly lower than the middle of the spectrum — do not call it scattering / second-order without that positional evidence. Only when negative delays exist.
  - **Signals & assignment:** state signs relative to the pre-zero signal, never as the absolute sign of a raw number — above pre-zero = absorption increases (positive signal; likely excited-state absorption, ESA, or photoinduced absorption), below = absorption decreases (negative signal; likely ground-state bleach, GSB, or stimulated emission, SE). For the strongest `reliable=true` band give the range, sign and assignment possibility, peak wavelength + change relative to baseline + "在原始时间轴上约 X ps 达到最强" (never "信号在 X ps 出现"); apparent lifetime only when `reliable=true` (dominant τ, amplitude shares, called 表观时间常数, R² if useful). Mention other clear positive/negative bands with their sign and GSB/SE or ESA possibility; omit noisy poor candidates. If none is reliable, say so plainly.
  - **Fit & correction note:** `kinetics` is a post-peak apparent screen; after fitted time constants add the correction sentence in the template (no time-zero / chirp correction, no IRF deconvolution, so the values are apparent time constants rather than intrinsic species lifetimes). Do not add unrelated generic caveats. When pixel changes exist without a coherent dynamic band, state that no credible dynamic signal was identified instead of calling the signal strength usable. Never add "ps" to footer metadata `Time Zero: 862`.

## Offline preview notes

The named preview HTML is fully offline (no network requests).

- **TAS**: linked 2D heatmap + transient spectrum + kinetics. Click/drag the heatmap to set both cursors; drag a dashed line in a line card to move that cursor. Both mini cards support wheel zoom and drag-to-pan (Escape cancels a drag).
- **Independent X/Y axis locks (line cards)**: a small icon-only padlock beside each axis title. Both closed (adaptive) by default; clicking opens/unlocks and freezes **only that axis** at its current range. Other clicks, cursor moves, zoom/pan and cross-panel updates still update the curve but leave the frozen axis unchanged; values outside a frozen Y range are clipped. Re-click to return to adaptive; "重置视图" restores both.
- **Editable axis endpoints (all TAS plots)**: two endpoint inputs overlaid on the tick labels; click, type, press **Enter** to apply, **Escape** to cancel. The heatmap cursor still works while editing. Wavelength/time endpoints must stay inside the data bounds with min < max; color/signal endpoints only need min < max. Editing a line-card Y range fixes that Y axis (its Y padlock opens); editing X updates the visible range. For kinetics, time endpoints are in raw ps and are reprojected when switching log y / Linear. "重置视图" restores the default signal-focused spectrum window, full heatmap ranges, automatic 95th-percentile color scale and all adaptive axes/locks.
- **TAS toolbar**: only "重置视图", "导出" and the brand action. There is no palette button and no auto/full color-scale button. The time-axis switch lives **only inside the kinetics card** as "log y" (lowercase, symlog, default) and "Linear"; it changes only that card, not the heatmap. "导出" saves the current transient spectrum and kinetics (in the kinetics card's current time scale) as SVG / 1200 dpi PNG / CSV, plus the current heatmap as a 1400×900 PNG. There are no background-subtraction, chirp, fitting, global-fit or pinned-spectrum controls.

Surface Xplorer Version2 UFS files (Wavelength/nm, Time, dA/DA signal) are read directly by the offline TAS preview; unsupported UFS versions, time units, signal types or corrupt structures return an explicit error, and text wavelength × time matrices CSV/TSV/TXT remain supported. See `references/capabilities.md` for TAS capability boundaries.
