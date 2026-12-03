# Changelog

All notable changes will be documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.8.0] - 2026-12-03

Full-catalog hardening pass against provider documentation. The model catalog goes from 71 to 63 models (38 image + 25 video) with 8 deprecated models removed, field-level fixes across all six providers, and dead code cleanup.

### Fixed — Schema Corrections

**Black Forest Labs**

- `flux-3-image-klein`: added missing `default: 16` to `steps` field.

**BytePlus**

- `dola-seedream-5-0-flash-260915`: added missing `optimize_prompt_options.mode` field (`standard` only).
- `dola-seedream-5-5-261028`: added missing `optimize_prompt_options.mode` field (`standard` only) and `safety_identifier` field.
- `dreamina-seedance-2-5-260628`, `dreamina-seedance-2-5-flash-261115`: added missing `omni_reference_task_type` field (`auto`, `reference`, `edit`, `extend`; default `auto`) for task-type constraint validation.

**Google**

- `gemini-3.1-flash-image`, `gemini-3.1-flash-lite-image`: corrected resolution enum value from `512` to `0.5K` per API specification (uppercase K notation required).

**Alibaba Cloud**

- `wan2.6-image`: corrected `parameters.size` default from `1280*1280` to `1K` (default for image editing mode with `enable_interleave=false`).
- `happyhorse-1.0-r2v`: removed undocumented `reference_video` from `input.media[].type` enum (docs only support `reference_image`).
- `wan2.7-r2v`: added missing `first_frame` to `input.media[].type` enum (docs confirm first-frame + reference joint control).

### Added

- Added `generation_omni_reference_task_type` semantic field and description for BytePlus Seedance 2.5 series task-type hinting.
- Added `generation_input_video_file` to Gemini Omni 1.2 Flash raw schema for video editing and extension via the Files API.
- Added hardening test assertions for Google Nano Banana image model field presence, Omni Flash video input, and Runway gen4.5/aleph2 output format and ProRes profile fields.

### Changed

- Reordered raw model schemas: Alibaba Cloud video models are now grouped under the Alibaba Cloud section (were misplaced after Black Forest Labs).
- Catalog count: 71 → 63 models (38 image, 25 video).

### Removed — Deprecated Models (8 removed)

**Alibaba Cloud (3 removed)**: `wan2.5-i2i-preview` (superseded by wan2.6/2.7 image models), `wan2.2-animate-mix`, `wan2.2-animate-move` (specialized animation models no longer in active use).

**Black Forest Labs (2 removed)**: `flux-2-pro-preview`, `flux-2-klein-9b-preview` — preview models removed in favor of stable counterparts.

**OpenAI (3 removed)**: `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare-2026-09-08` — dated snapshots removed; use the base model names instead.

### Removed — Dead Code Cleanup

- Removed `character` and `animation` workflow types from `SemanticWorkflow` union (no models use them).
- Removed `CHARACTER_TYPE_FILE_MAP` export and character.uri polymorphic resolution logic from the refiner.
- Removed 16 orphaned `GENERATION_PREFIX_MAP` entries: `bodyControl`, `expressionIntensity`, `generateAudio`, `image_prompt_strength`, `input.function`, `input.mask_image_url`, `negativePrompt`, `raw`, `parameters.mode` (animate), `parameters.strength`, `parameters.top_scale`, `parameters.bottom_scale`, `parameters.left_scale`, `parameters.right_scale`, `parameters.upscale_factor`, `parameters.is_sketch`.
- Removed 6 orphaned `INPUT_FILE_MAP` entries: `input.base_image_url`, `input.images`, `input.image_url`, `image_prompt`, `references[].uri`, `reference.uri`, `input.video_url`.
- Removed 6 orphaned `SKIP_FIELDS` entries: `character.type`, `reference.type`, `references[].type`, `version`, `draft_cache`, `user`.
- Removed orphaned description: `generation_check_image`.

## [0.7.0] - 2026-11-29

Complete provider documentation re-audit. The model catalog goes from 57 to 71 models (44 image + 27 video) with 34 models added, 20 deprecated models removed, and schema updates across all six providers.

### Added — New Models (34 added)

**Alibaba Cloud (8 new)**

- `qwen/image-2.1-pro`, `qwen/image-2.1-turbo`, `qwen/image-3`, `qwen/image-3-pro` — Qwen Image 2.1/3.0 series replacing the deprecated Qwen 1.x and 2.0 models.
- `happyhorse/1.1-t2v`, `happyhorse/1.1-i2v`, `happyhorse/1.1-r2v` — HappyHorse 1.1 series with 480P/720P/1080P resolution support.
- `wan/3.0-video`, `wan/3.0-video-prime` — Wan 3.0 all-in-one video generation (text, image, reference, editing, extension) with up to 30s duration at 30fps. Prime variant offers priority-tier inference routing.

**Black Forest Labs (5 new)**

- `bfl/flux-2-pro-preview`, `bfl/flux-2-klein-9b-preview` — FLUX 2 preview models.
- `bfl/flux-3-image`, `bfl/flux-3-image-klein`, `bfl/flux-3-video` — FLUX 3 series with new `images` array input, resolution tiers, search grounding, and multi-mode video generation (t2v, i2v, v2v, draft_enhance).

**BytePlus (5 new)**

- `bytedance/seedream-5`, `bytedance/seedream-5-flash`, `bytedance/seedream-5-pro`, `bytedance/seedream-5.5` — Seedream 5.x series with layer decomposition, rich-text OCR, and native RGBA support.
- `bytedance/seedance-2.0-mini`, `bytedance/seedance-2.5`, `bytedance/seedance-2.5-flash` — Seedance 2.x series with reference-to-video, video editing, video extension, and up to 4K/30s output.

**Google (3 new)**

- `google/nano-banana-2.1`, `google/nano-banana-2-lite` — Nano Banana 2.x series with 4K output, search grounding, thinking modes, and up to 14 reference images.
- `google/omni-flash` — Gemini Omni 1.2 Flash for video generation (replacing Veo 3.1 preview).

**OpenAI (8 new)**

- `gpt/image-1-mini`, `gpt/image-1.5` — GPT Image 1 variants with complexity, GIF output (frame_count/frame_duration_ms), input_fidelity, and markup overlay support.
- `gpt/image-2-2026-04-21` — Dated snapshot of GPT Image 2.
- `gpt/image-2.5-sunburst`, `gpt/image-2.5-sunburst-2026-09-08`, `gpt/image-2.5-flare`, `gpt/image-2.5-flare-2026-09-08` — GPT Image 2.5 family with `xhigh`/`max` quality tiers.
- `gpt/image-2.6-sunburst`, `gpt/image-2.6-flare`, `gpt/chatgpt-image-latest` — Latest GPT Image models.

**Runway (no new models)**

- Existing models updated with new fields (see Changed).

### Changed — Schema Updates

**Alibaba Cloud**

- HappyHorse 1.0 (t2v, i2v, r2v): added `480P` to `generation_resolution` enum.
- HappyHorse 1.1 R2V: accepts only `reference_image` media type (1.0 also accepted `reference_video`).

**Black Forest Labs**

- FLUX 3 Image: added `generation_resolution` (`768sq`–`4k` + `match_input`) and `generation_search_grounding` (boolean, default `true`).
- FLUX 3 Image Klein: added `generation_resolution` (`768sq`–`4k`), updated `generation_width`/`generation_height` minimum from 64 to 256, removed `generation_seed`, `generation_steps`, and `generation_output_format`.

**OpenAI (all 11 models)**

- Added `generation_complexity`, `generation_frame_count`, `generation_frame_duration_ms`, `generation_input_fidelity`, and `generation_markup` fields across the GPT Image model family.

**Runway**

- gen4.5 and aleph2: added `generation_output_format` with HDR options (`hdr10`, `hlg`, `sdr_rec709_10bit`, `hdr_pq_12bit_master`, `hdr_prores`, `hdr_png_sequence`, `hdr_exr_sequence`, `hdr_exr_acescg_sequence_1_3`, `hdr_exr_acescg_sequence_2_0`) and `generation_prores_profile` (`422`, `4444`, `422 Proxy`, `422 LT`, `422 HQ`, `4444 XQ`).

**Semantic field mappings**

- Added 15+ new generation-prefix mappings: `complexity`, `frame_count`, `frame_duration_ms`, `input_fidelity`, `markup`, `mode`, `grounding`, `layer_decomposition`, `layer_decomposition_options.*`, `outputFormat`, `proresProfile`, `parameters.audio`, `disable_pup`, `enable_thinking`, `negative_prompt`.
- Added field descriptions for all new semantic fields.

### Removed — Deprecated Models (20 removed)

**Alibaba Cloud (8 removed)**: `qwen-image`, `qwen-image-2.0`, `qwen-image-2.0-pro`, `qwen-image-plus`, `qwen-image-max`, `qwen-image-edit`, `qwen-image-edit-plus`, `qwen-image-edit-max`, `wanx2.1-imageedit` — superseded by Qwen Image 2.1/3.0 series.

**Black Forest Labs (2 removed)**: `flux-pro-1.1`, `flux-pro-1.1-ultra` — superseded by FLUX 2/3 series.

**BytePlus (1 removed)**: `seedance-1-5-pro-251215` — superseded by Seedance 2.x series.

**Google (3 removed)**: `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `veo-3.1-lite-generate-preview`, `imagen-4.0-generate-001`, `imagen-4.0-fast-generate-001`, `imagen-4.0-ultra-generate-001` — Imagen shut down, Veo 3.1 preview shut down; replaced by Nano Banana image models and Gemini Omni Flash video.

**Runway (1 removed)**: `act_two`, `gen4_aleph` — superseded by updated gen4.5 and aleph2 models.

### Removed — Deprecated Semantic Fields

- Removed unused field descriptions: `generation_body_control`, `generation_bottom_scale`, `generation_expression_intensity`, `generation_function`, `generation_image_prompt_strength`, `generation_is_sketch`, `generation_left_scale`, `generation_raw`, `generation_right_scale`, `generation_strength`, `generation_top_scale`, `generation_upscale_factor`.
- Removed `numberOfImages` prefix mapping (no longer used by any model).

## [0.6.1] - 2026-06-24

### Changed

- Black Forest Labs FLUX 1.1 [pro] ultra `generation_aspect_ratio` is now an enum of common presets (`21:9`, `16:9`, `3:2`, `4:3`, `1:1`, `3:4`, `2:3`, `9:16`, `9:21`; default `16:9`) instead of a free-form string. BFL accepts any ratio between 21:9 and 9:21, but surfacing the common presets lets consumers render it as a dropdown that matches every other model's aspect ratio field while keeping BYOK validation aligned.

## [0.6.0] - 2026-06-23

### Changed

- Recategorized video model workflows to reflect true capabilities. Workflow inference now derives `video-to-video` only for models that edit a **required primary** video input, and adds two dedicated workflows for specialized models:
  - `video-to-video` is now limited to the four genuine video editors: Runway Aleph 2, Runway Gen-4 Aleph, HappyHorse 1.0 Video Edit, and Wan 2.7 VideoEdit.
  - Reference (`reference_video`) and continuation (`first_clip`) inputs no longer imply `video-to-video`. HappyHorse 1.0 R2V, Wan 2.7 R2V, Wan 2.7 I2V, ByteDance Seedance 2.0, and Seedance 2.0 Fast are now image/reference-to-video only.
  - Added `character` workflow for performance transfer driven by a reference (Runway Act Two).
  - Added `animation` workflow for a still image animated by a required driving video (Wan 2.2 Animate Mix and Move).

### Removed

- Removed the `character-performance` workflow, superseded by the more precise `character` workflow.

## [0.5.1] - 2026-06-22

### Fixed

- Added safe square defaults to dimensional fields that previously synthesized an out-of-range value when a client (or a downstream agent that auto-fills omitted fields) left them blank:
  - Black Forest Labs: Flux 2 Flex, Klein 4B, Klein 9B, Max, and Pro `generation_width`/`generation_height` now default to `1024`. They previously defaulted to `0`, which is below the documented `64` minimum and was rejected with `generation_width must be >= 64`.
  - Alibaba Cloud: Qwen Image 2.0, Qwen Image 2.0 Pro, Qwen Image Edit Max, and Qwen Image Edit Plus `generation_size` now default to `1024*1024` instead of an empty string.

### Notes

- These dimensional defaults are BabySea schema-completion conveniences, not provider-documented defaults (the providers treat the dimensions as optional/auto-sized); they are marked `// custom` in the raw schema source.

## [0.5.0] - 2026-06-21

### Changed

- Restructured the Runway Aleph 2 schema to provider-native keyframe references and a `targetAspectRatio` control with standard aspect-ratio values (such as `16:9`), replacing the previous typed reference list.

### Fixed

- Validated every model schema against the inference provider documentation as the single source of truth and corrected provider-native values across all 57 models:
  - Black Forest Labs: dropped the synthesized Flux `seed` default, minimum, and maximum (the docs document only an example value, not a default) and published the Flux Pro 1.1 Ultra aspect ratio as a free-form provider value.
  - BytePlus: removed the undocumented `off` prompt-enhancement mode from the Seedream models.
  - Google: corrected resolution tokens (`0.5K` to `512`, `4K` to `4k`) and added the missing `4k` option for Veo 3.1 Fast.
  - Runway: made `promptText` and `duration` optional on Gen-4 Turbo to match the API.
  - Alibaba Cloud: marked the Wan 2.2 Animate `mode` control as required with no default, matching the provider's required field.

## [0.4.5] - 2026-06-20

### Fixed

- Removed unsupported Google Veo 3.1 `negativePrompt` request fields from every Veo 3.1 variant schema so clients no longer emit invalid Gemini API parameters.

## [0.4.4] - 2026-06-18

### Fixed

- Corrected video workflow inference so optional reference-image fields no longer make video-to-video models appear as primary image-to-video models; Runway Aleph, Wan 2.7 Video Edit, and HappyHorse Video Edit now publish only `video-to-video`, while Wan and HappyHorse reference-to-video models keep both image/video workflows.

## [0.4.3] - 2026-06-17

### Fixed

- Removed the unsupported Google Veo 3.1 `generateAudio` request control from the generated schema so BYOK clients no longer send an invalid Gemini API parameter.

## [0.4.2] - 2026-06-16

### Fixed

- Corrected provider defaults in the generated schema catalog, including BFL Flux seed defaults, and locked raw-to-refined default preservation across all 57 models.
- Removed non-file example metadata from raw and public schemas so generated schemas only expose documented defaults and constraints.

## [0.4.1] - 2026-06-16

### Changed

- Updated the pnpm and node version.

## [0.4.0] - 2026-06-16

### Added

- Published canonical provider model identifiers as `providerModel` on model records, model summaries, and schema model metadata, so BYOK applications can route provider calls without maintaining their own model-id catalog.
- Added package lifecycle guards so `npm pack` builds `dist` and `npm publish` runs the public package check before publishing.

## [0.3.2] - 2026-06-15

### Changed

- Consolidated provider output-count controls, including Alibaba `max_images` and BytePlus `sequential_image_generation_options.max_images`, under `generation_output_number` while keeping provider modes such as sequential generation, partial images, return-last-frame, and masks as separate fields.

## [0.3.1] - 2026-06-15

### Changed

- Refactored the private schema source so provider-native raw schemas are tracked separately from BabySea standard model names and refined `generation_*` schemas.
- Promoted `generation_moderation` into the core schema tier so moderation controls appear alongside primary generation inputs.
- Normalized diverse image, video, and audio input-file terms through dedicated converter maps, including polymorphic media roles such as first frame, last frame, reference image, reference video, and reference audio.

### Fixed

- Removed semantic workflow defaults from raw provider schemas so raw model definitions remain aligned with provider documentation.
- Added `requiredAnyOf` metadata for polymorphic required media inputs so models can express “one of these input files is required” without incorrectly requiring every possible media type.

## [0.3.0] - 2026-06-15

### Changed

- Aligned image sizing schemas with provider-native request fields across all 57 models: models that accept raw `size` expose `generation_size`, models that accept raw `width`/`height` expose `generation_width` and `generation_height`, and models that accept raw `ratio`/`resolution` keep `generation_ratio`/`generation_resolution` without synthesized replacement fields.
- Removed ratio/resolution-to-size and size-to-width/height provider payload synthesis; Semantic Lady now passes provider-native sizing values through under their `generation_*` names instead of converting between sizing dialects.
- Updated Runway schemas to use provider-native pixel-ratio values (for example `1280:720`) where Runway expects those values directly.
- Promoted `generation_size`, `generation_width`, and `generation_height` into the core schema tier so native size controls appear in the primary field set for models that support them.

### Fixed

- Preserved the existing moderation normalization boundary while removing unrelated sizing value normalization, so moderation remains the only cross-provider value abstraction handled by Semantic Lady.

## [0.2.3] - 2026-06-14

### Fixed

- Re-audited all 57 model request schemas against the raw provider docs under `source-of-truth-docs-raw-schema` and added a locked field-matrix regression test for every model.
- Removed response-only or unsupported request fields from provider schemas, including generated output format/count fields on Alibaba Cloud video, BytePlus video, Google Veo video, and fixed-format image models where the raw docs do not accept those inputs.
- Corrected model-specific media and parameter support for HappyHorse, BytePlus Seedance, Google Veo 3.1 variants, BFL raw width/height controls, and Qwen public-to-provider model mapping.

## [0.2.2] - 2026-06-13

### Fixed

- Added documented `7:9` and `9:7` aspect ratios for `z/image-turbo`.
- Aligned BytePlus video provider payloads with multimodal reference role requirements by emitting `reference_image`, `reference_video`, and `reference_audio` roles where required.

## [0.2.1] - 2026-06-12

### Fixed

- Corrected Google Veo 3.1 schemas: durations are constrained to numeric `4`, `6`, or `8`, `generation_seed` is non-negative, `4K` casing is preserved, and provider input no longer emits image-count fields for Veo video requests.
- Added numeric enum support for integer/number fields in the public schema metadata.

## [0.2.0] - 2026-06-10

### Changed

- Revalidated all 57 model schemas against current inference provider documentation.
- Restricted aspect-ratio enums to provider-accepted values where ratios are passed verbatim (Alibaba Cloud Wan/HappyHorse video, BytePlus Seedance, Google Gemini/Imagen/Veo).
- Corrected Alibaba Cloud schemas: fixed-size Qwen Image/Max tiers, Qwen Image Edit no longer exposes size or prompt enhancement, Z-Image prompt enhancement defaults off, Wan 2.7 video resolutions are `720P`/`1080P` (default `1080P`), Wan 2.2 Animate `generation_check_image` defaults to `true`, and prompts are optional for image-to-video and video-edit workflows.
- Corrected Black Forest Labs schemas: guidance, steps, and prompt upsampling are FLUX.2 Flex only; FLUX 1.1 Pro Ultra is aspect-ratio driven with raw mode and image prompt strength; FLUX 1.1 Pro no longer exposes raw mode.
- Removed unsupported `generation_seed` from BytePlus Seedream image models and OpenAI GPT Image 2.
- Seedream 4.0 prompt enhancement now defaults to `standard` with a `fast` option.
- Nano Banana Pro output resolutions are `1K`/`2K`/`4K`; Imagen 4 Fast is `1K` only.
- Veo 3.1 family now supports `16:9`/`9:16`, 4-8 second durations, negative prompts, audio on by default, and last-frame input (non-Lite).
- GPT Image 2 output number raised to 10 and resolutions extended to `4K`.
- Runway seeds are non-negative, video-to-video models no longer expose the deprecated ratio, and Gen-4 Image Turbo requires reference images.

### Added

- Added the public Semantic Lady SDK package with a generated local model schema catalog.
- Added resolver helpers for model lookup, model summaries, and `core`, `advanced`, and `full` schema views.
- Added OSS utility files, GitHub issue templates, pull request template, Dependabot config, and package/security workflows.

### Security

- Documented the BYOK boundary: Semantic Lady contains no backend client, provider credentials, hosted API calls, telemetry, or provider execution path.

## [0.1.0] - 2026-06-09

### Added

- Initial public SDK release candidate for normalized `generation_*` image and video model schemas.
