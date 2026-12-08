# Asset attribution / 素材来源

This file records the assets used by the current website, checked on 2026-10-12. Rights remain with their respective owners. Linking a project, showing its name or mark, or including an Apache-licensed architecture figure does not grant rights to its trademarks or to unrelated InferMatrix branding.

## Typeface

The site uses the unmodified Latin normal variable font from [Inter, Fontsource 5.3.1](https://www.npmjs.com/package/@fontsource-variable/inter/v/5.3.1), copyright The Inter Project Authors, under the [SIL Open Font License 1.1](licenses/Inter-OFL.txt).

## Official upstream architecture assets

### vLLM-Omni

- Included file: `assets/architecture/omni.png` (1757 × 895).
- Source: [vllm-project/vllm-omni architecture figure](https://github.com/vllm-project/vllm-omni/blob/main/docs/source/architecture/omni-modality-model-architecture.png).
- Original Git blob: `7bbd5b9b3ec99b9a15165e0467ce6353feae56f6`; the included PNG is byte-identical to that blob.
- Upstream project: vLLM-Omni; authors and contributors retain their rights.
- License: Apache License 2.0. A complete, unchanged copy of the upstream license is included as [licenses/vllm-omni-LICENSE.txt](licenses/vllm-omni-LICENSE.txt).
- No image modifications.

### afd-plugin

- Included file: `assets/architecture/afd.svg` (1280 × 720).
- Source: [vllm-project/afd-plugin architecture figure](https://github.com/vllm-project/afd-plugin/blob/main/docs/assets/vllm-afd-plugin-architecture.svg).
- Original Git blob: `99e3065a5dd82aaf0870ddbf86760c78edbd2e02`.
- Upstream project: afd-plugin; authors and contributors retain their rights.
- License: Apache License 2.0. A complete, unchanged copy of the upstream license is included as [licenses/afd-plugin-LICENSE.txt](licenses/afd-plugin-LICENSE.txt). That license file also retains the upstream notice concerning CAM operator code; no CAM operator code is distributed here.
- Modification notice: the deployed SVG retained here contains one additional trailing newline compared with the original Git blob. Diagram geometry, text, embedded source, and metadata are unchanged. See also [the accompanying modification notice](assets/architecture/afd.svg.license).

The vLLM-Omni and afd-plugin source repositories had no separate NOTICE in the checked locations.

### vLLM-GR

- Included file: `assets/architecture/gr.svg` (1200 × 380), byte-identical to the upstream figure.
- Source: [vLLM-GR model architecture](https://github.com/vllm-project/vllm-gr/blob/dda07adc0fee8e269d89c0d82359e778bfa72b10/docs/assets/framework-overview.svg).
- Original Git blob: `b376f0795b1f6919b3cb0e005e5168068a1a8068`.
- License: Apache License 2.0. The upstream [LICENSE](licenses/vllm-gr-LICENSE.txt) and [NOTICE](licenses/vllm-gr-NOTICE.txt) accompany the figure.

## Supplied InferMatrix artwork

- `assets/infermatrix-logo.png`: supplied InferMatrix logo, 2048 × 683; original PNG bytes preserved.
- `assets/favicon.svg`: favicon wrapper embedding that exact original logo PNG. The SVG changes the presentation viewport; it does not redraw the logo.
- [InferMatrix brand poster](assets/infermatrix-poster.jpg) is the supplied 1800 × 900 JPEG featuring seven projects. The preview and download use the original file.
- [Earlier InferMatrix poster](assets/infermatrix-poster.png) is the 1862 × 2048 PNG used as the source for the architecture redraws below.

These assets were supplied for this website. No additional license grant for the logo, poster, or third-party marks within them is made here. The licenses for the upstream figures above do not apply to InferMatrix branding as a whole.

## Poster-matched vector redraws

The three files below are SVG transcriptions of individual panels in the supplied poster. They are clearly identified in the interface as poster-based redraws. Their editable SVG geometry and text are the source files.

- `assets/architecture/router-poster.svg` (1800 × 1360): panel 03, vllm-router. Retains the poster's API, profiling/monitoring, scheduling, cache, transport, and worker hierarchy. Three tiny annotations that could not be read reliably were omitted. The small vLLM mark is a vector approximation. The redraw uses the site’s vllm-router spelling. This depicts the poster concept and is not a claim about the current project implementation.
- `assets/architecture/agent-poster.svg` (1295 × 1260): panel 04, agent-infer. Redraw of the poster architecture, rather than the separately styled architecture image in the current project repository.
- `assets/architecture/rlt-poster.svg` (1544 × 1028): panel 05, recurrent looped Transformer / OURO inference. Retains the light-background, multiple-pass illustration from the poster. Website text uses the updated recurrent looped Transformer description.

Source for all three: [the included InferMatrix poster](assets/infermatrix-poster.png). These redraws do not receive an Apache-2.0 license merely because the projects they illustrate use one. No new blanket licensing or trademark permission is asserted.

## Runtime fonts

`styles.css` requests DM Sans and Manrope through Google Fonts. No font binaries are bundled in this repository. Font delivery is an external browser request and falls back to system fonts when unavailable.

## Machine-readable record

[ASSET_PROVENANCE.json](ASSET_PROVENANCE.json) records the included assets and their hashes. [SHA256SUMS](SHA256SUMS) records this source snapshot. Older, unused diagrams and preview images are not included.

## OpenDirector partner logo — 2026-11-09

`assets/partners/opendirector-logo.png` is the 1600 × 504 PNG supplied by the user for the Partners section. Original image bytes, colors and proportions are preserved. The logo links to [ThinkFlowLab/OpenDirector](https://github.com/ThinkFlowLab/OpenDirector). No additional license or trademark permission is asserted.

## OpenVoice partner wordmark

The [OpenVoice wordmark](https://github.com/ThinkFlowLab/OpenVoice/blob/a7266b5f2a2f13b6a687e0d9b315f4523b80e166/docs/assets/openvoice-wordmark.svg) is included unchanged from the project repository.

## October 19 additions
InferRSI architecture is a brand-styled original SVG redraw based on the linked project documentation; it is not the upstream graphic. See INFERRSI.md. Video provenance is recorded in SHOWCASE.md. Benchmark sources and exact revisions are in BENCHMARK_EVIDENCE.json. Existing asset licenses are unchanged.

## Local MIRA assistant prototype — 2026-10-23

- `assets/mira/mira-guide.png`: generated with the built-in `image_gen` tool for this local homepage concept prototype; 1024 × 1536 RGBA PNG with transparency.
- Identity reference: the project's original MIRA / 小矩 character concept created in the preceding design round, `output/mascot/infermatrix-mira-concept-v1.png` in the parent workspace. This asset is a new half-body illustration following that character design.
- Intended use: local visual and interaction testing of the homepage assistant. The demo does not connect to a real model service.
- The generation prompt is retained in `assets/mira/mira-guide-prompt.txt`. No additional asset license or trademark permission is asserted by this record.

## Full-body MIRA floating sticker — 2026-10-24

- `assets/mira/mira-sticker-v1.png`: a full-body chibi version of the project-original MIRA character, generated using built-in `image_gen` with a transparent background. The original generated PNG is preserved at 1024 × 1536.
- Used only for the small floating assistant launcher after the navigation scrolls out of view. The header and conversation avatars retain the existing asset.
- The prompt is retained in `assets/mira/mira-sticker-v1-prompt.txt`; dimensions, bytes and hash are recorded in `ASSET_PROVENANCE.json`. No additional asset license is asserted.
