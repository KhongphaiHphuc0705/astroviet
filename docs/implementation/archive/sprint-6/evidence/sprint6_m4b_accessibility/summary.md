# Sprint 6 M4b — S6.4b.10 Accessibility, Responsive & Visual QA Summary

**Date:** 2026-12-31 (UTC+7)
**Policy:** D-M4B-20 (Git keeps manifests, logs, scripts, lossless WebP samples; Google Drive holds full verified PNG ZIPs)

## 1. Automated Live Chromium Audits (PASS)

| Category | Scope | Result | Artifact |
|---|---|---|---|
| Visual Evidence (G-D + Regression) | 70 PNGs (`W10` Settings, `W11` KB Library, `W12` Article, `W13` ArticleNotFound, `W14` Privacy, `W15` Terms, `W16` 404, plus regression Landing/Login/Register × Light/Dark) | **PASS** (70/70 PNGs, `24,511,869` bytes, `0` overflows) | [manifest.csv](../sprint6_m4b_after/manifest.csv) · [verification.txt](../sprint6_m4b_after/verification.txt) |
| Google Drive Archive (G-D) | Folder `1NM27zHFiuH1cF1CfCYqr1ic3vRTta8UV` (`Shared: false`, single owner) · File `1iY1m32ZZmw5quOZRFPRdzjNzFssrkajz` (`AstroViet-S6-M4b-G-D-after-v2.zip`, `24,200,275` bytes, SHA-256 `65088506E7E795DBF5BF6DB7524B5043633FA75B03764A8419EE5800B8205E79`) | **PASS** (round-trip download & fresh extract verified 70/70 PNGs) | [verification.txt](../sprint6_m4b_after/verification.txt) |
| Lossless WebP Samples | 5 representative views (`settings`, `kb`, `article`, `privacy`, `404`) | **PASS** (5/5 exact RGBA pixel match, Pillow 11.0.0 / libwebp 1.4.0) | [samples.csv](../sprint6_m4b_after/samples.csv) |
| Live `axe-core` (WCAG 2.0/2.1 A & AA) | 15 routes × 2 themes = 30 runs (fixed 1 `color-contrast` defect on `ChartViewerShell` aspect switch hint `text-muted` → `text-secondary`) | **PASS** (`0` violations across 30/30 runs) | [axe-live.csv](axe-live.csv) |
| Responsive Overflow & Reduced Motion | 15 routes × 5 viewports (`320/375/768/1024/1440`) × 2 themes = 150 checks | **PASS** (`0` horizontal overflows, `0` running animations under `prefers-reduced-motion: reduce`) | [responsive.csv](responsive.csv) |
| Computed WCAG 2.1 Contrast | 34 pairs across Settings, KB Library, KB Article, Legal, W16 404 (Light & Dark) | **PASS** (34/34 ≥ threshold) | [contrast.csv](contrast.csv) |

## 2. Owner review on 2026-12-31

[Manual report](S6.4b.10-Manual-Test-Report.md) covers dev@2e896bd plus working tree 9–10 in Chrome 159 on Windows 11, OS scale 100%. Both themes passed the listed keyboard and focus flows, real browser zoom at 200% and reduced motion. NVDA/VoiceOver remain NOT VERIFIED (KG-S6-06 and KG-F6-14 OPEN). Owner accepted G-C, G-D and progression to task 11, and accepted KG-M6-08 as an exception. See the original report for the precise scope. It predates the refreshed G-D manifest.

## 3. Reproduction and limits

Windows 11, Node 22.18.0, npm 10.9.3, Chromium headless via Playwright. Isolated Vite dev server on 127.0.0.1 port 4271, default consent. Run capture-m4b-qa.mjs in a disposable archive with BASE_URL set to that server. Use SOURCE_SHA=2e896bd+S6.4b.9-10-KB-full-width for this precommit run. All 70 hashes from the replay match v2. Retained v1 provenance for 50 PNGs outside W11/W12. Of 20 refreshed, only six at 1440 changed. Run samples.py and verify.py <zip> in the after directory to reproduce the RGBA and ZIP checks. Restore the G-D folder as originals for sampling.

Live DOM checks ran with mocked session and synthetic data. Recalculated the 34 ratios from captured sRGB values after correcting the blue coefficient from 0.722 to 0.0722. The backgrounds are nearest opaque CSS colors, not worst-case gradient pixels. The two chart rows are separate reference pairs from the visual review. The manual report remains unchanged. Unknown slug and 404 are separate states. No new screenshots of RootErrorBoundary, W17 or real browser zoom. See the matrix for outstanding checks.
