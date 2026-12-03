<div align="center">

<img src="public/icon.png" width="100" alt="Semantic Lady icon" />

# Semantic Lady

Schema unification SDK for generative media model APIs across inference providers.

### A shared schema for generative AI models.

<br />

[![BabySea OSS](https://custom-icon-badges.demolab.com/badge/babysea-oss-DB2777?style=for-the-badge&logo=babysea&logoColor=white)](#babysea-oss-taxonomy)
[![License](https://custom-icon-badges.demolab.com/badge/license-apache_2.0-059669?style=for-the-badge&logo=apache&logoColor=white)](LICENSE)

<br/>

<strong>Checks</strong>

[![npm](https://img.shields.io/npm/v/semantic-lady?style=for-the-badge&color=CB3837&logo=npm&logoColor=white)](https://www.npmjs.com/package/semantic-lady)
[![GitLabCI](https://img.shields.io/gitlab/pipeline-status/babysea/semantic-lady?branch=main&style=for-the-badge&label=gitlabci&logo=gitlab&logoColor=white&color=FC6D26)](https://gitlab.com/babysea/semantic-lady/-/commits/main)
[![CodeQL](https://img.shields.io/github/actions/workflow/status/babysea-community/semantic-lady/codeql.yml?style=for-the-badge&label=codeql&logo=github&logoColor=white)](https://github.com/babysea-community/semantic-lady/actions/workflows/codeql.yml)
[![Package](https://img.shields.io/github/actions/workflow/status/babysea-community/semantic-lady/package-check.yml?style=for-the-badge&label=package&logo=npm&logoColor=white)](https://github.com/babysea-community/semantic-lady/actions/workflows/package-check.yml)

<br/>

<img src="public/card.png" alt="Semantic Lady card" />

</div>

<br/>

## BabySea OSS taxonomy

BabySea open source projects are organized into three categories:

| Category  | Description                                                                                            |
| :-------- | :----------------------------------------------------------------------------------------------------- |
| Starter   | Ready-to-use applications or project templates that developers can deploy, customize, and extend.      |
| SDK       | Reusable developer libraries, APIs, and tools for integrating capabilities into applications.          |
| Primitive | Foundational building blocks that provide specialized capabilities for other applications and systems. |

---

## Contents

- [Supported Inference Providers and Models](#supported-inference-providers-and-models)
- [1. Overview](#1-overview)
- [2. Architecture](#2-architecture)
- [3. Quickstart](#3-quickstart)
- [4. Security and Compliance](#4-security-and-compliance)
- [5. Community](#5-community)
- [6. License](#6-license)
- [7. Changelog](#7-changelog)

---

## Supported Inference Providers and Models

63 models across 6 inference providers (38 image + 25 video). For detailed field schemas, defaults, enums, and constraints, refer to [`catalog.generated.ts`](src/catalog.generated.ts).

| No  | Inference API                        | Semantic Lady API               | Semantic Lady UI            |
| :-- | :----------------------------------- | :------------------------------ | :-------------------------- |
|     | **Alibaba Cloud — Image**            |                                 |                             |
| 1   | `qwen-image-2.1-pro`                 | `qwen/image-2.1-pro`            | Qwen Image 2.1 Pro          |
| 2   | `qwen-image-2.1-turbo`               | `qwen/image-2.1-turbo`          | Qwen Image 2.1 Turbo        |
| 3   | `qwen-image-3.0`                     | `qwen/image-3`                  | Qwen Image 3                |
| 4   | `qwen-image-3.0-pro`                 | `qwen/image-3-pro`              | Qwen Image 3 Pro            |
| 5   | `wan2.6-image`                       | `wan/2.6-image`                 | Wan 2.6 Image               |
| 6   | `wan2.6-t2i`                         | `wan/2.6-t2i`                   | Wan 2.6 T2I                 |
| 7   | `wan2.7-image`                       | `wan/2.7-image`                 | Wan 2.7 Image               |
| 8   | `wan2.7-image-pro`                   | `wan/2.7-image-pro`             | Wan 2.7 Image Pro           |
| 9   | `z-image-turbo`                      | `z/image-turbo`                 | Z Image Turbo               |
|     | **Alibaba Cloud — Video**            |                                 |                             |
| 10  | `happyhorse-1.0-i2v`                 | `happyhorse/1.0-i2v`            | HappyHorse 1.0 I2V          |
| 11  | `happyhorse-1.0-r2v`                 | `happyhorse/1.0-r2v`            | HappyHorse 1.0 R2V          |
| 12  | `happyhorse-1.0-t2v`                 | `happyhorse/1.0-t2v`            | HappyHorse 1.0 T2V          |
| 13  | `happyhorse-1.0-video-edit`          | `happyhorse/1.0-video-edit`     | HappyHorse 1.0 Video Edit   |
| 14  | `happyhorse-1.1-i2v`                 | `happyhorse/1.1-i2v`            | HappyHorse 1.1 I2V          |
| 15  | `happyhorse-1.1-r2v`                 | `happyhorse/1.1-r2v`            | HappyHorse 1.1 R2V          |
| 16  | `happyhorse-1.1-t2v`                 | `happyhorse/1.1-t2v`            | HappyHorse 1.1 T2V          |
| 17  | `wan2.7-i2v-2026-04-25`              | `wan/2.7-i2v-2026-04-25`        | Wan 2.7 I2V                 |
| 18  | `wan2.7-r2v`                         | `wan/2.7-r2v`                   | Wan 2.7 R2V                 |
| 19  | `wan2.7-t2v`                         | `wan/2.7-t2v`                   | Wan 2.7 T2V                 |
| 20  | `wan2.7-videoedit`                   | `wan/2.7-videoedit`             | Wan 2.7 Video Edit          |
| 21  | `wan3.0-video`                       | `wan/3.0-video`                 | Wan 3.0 Video               |
| 22  | `wan3.0-video-prime`                 | `wan/3.0-video-prime`           | Wan 3.0 Video Prime         |
|     | **Black Forest Labs — Image**        |                                 |                             |
| 23  | `flux-2-flex`                        | `bfl/flux-2-flex`               | FLUX 2 Flex                 |
| 24  | `flux-2-klein-4b`                    | `bfl/flux-2-klein-4b`           | FLUX 2 Klein 4B             |
| 25  | `flux-2-klein-9b`                    | `bfl/flux-2-klein-9b`           | FLUX 2 Klein 9B             |
| 26  | `flux-2-max`                         | `bfl/flux-2-max`                | FLUX 2 Max                  |
| 27  | `flux-2-pro`                         | `bfl/flux-2-pro`                | FLUX 2 Pro                  |
| 28  | `flux-3-image`                       | `bfl/flux-3-image`              | FLUX 3 Image                |
| 29  | `flux-3-image-klein`                 | `bfl/flux-3-image-klein`        | FLUX 3 Image Klein          |
|     | **Black Forest Labs — Video**        |                                 |                             |
| 30  | `flux-3-video`                       | `bfl/flux-3-video`              | FLUX 3 Video                |
|     | **BytePlus — Image**                 |                                 |                             |
| 31  | `seedream-4-0-250828`                | `bytedance/seedream-4`          | Seedream 4                  |
| 32  | `seedream-4-5-251128`                | `bytedance/seedream-4.5`        | Seedream 4.5                |
| 33  | `seedream-5-0-lite-260128`           | `bytedance/seedream-5-lite`     | Seedream 5 Lite             |
| 34  | `seedream-5-0-260128`                | `bytedance/seedream-5`          | Seedream 5                  |
| 35  | `dola-seedream-5-0-flash-260915`     | `bytedance/seedream-5-flash`    | Seedream 5 Flash            |
| 36  | `dola-seedream-5-0-pro-260628`       | `bytedance/seedream-5-pro`      | Seedream 5 Pro              |
| 37  | `dola-seedream-5-5-261028`           | `bytedance/seedream-5.5`        | Seedream 5.5                |
|     | **BytePlus — Video**                 |                                 |                             |
| 38  | `dreamina-seedance-2-0-260128`       | `bytedance/seedance-2.0`        | Seedance 2.0                |
| 39  | `dreamina-seedance-2-0-fast-260128`  | `bytedance/seedance-2.0-fast`   | Seedance 2.0 Fast           |
| 40  | `dreamina-seedance-2-0-mini-260615`  | `bytedance/seedance-2.0-mini`   | Seedance 2.0 Mini           |
| 41  | `dreamina-seedance-2-5-260628`       | `bytedance/seedance-2.5`        | Seedance 2.5                |
| 42  | `dreamina-seedance-2-5-flash-261115` | `bytedance/seedance-2.5-flash`  | Seedance 2.5 Flash          |
| 43  | `seedance-1-0-pro-250528`            | `bytedance/seedance-1-pro`      | Seedance 1 Pro              |
| 44  | `seedance-1-0-pro-fast-251015`       | `bytedance/seedance-1-pro-fast` | Seedance 1 Pro Fast         |
|     | **Google — Image**                   |                                 |                             |
| 45  | `gemini-2.5-flash-image`             | `google/nano-banana`            | Google Nano Banana          |
| 46  | `gemini-3-pro-image`                 | `google/nano-banana-pro`        | Google Nano Banana Pro      |
| 47  | `gemini-3.1-flash-image`             | `google/nano-banana-2`          | Google Nano Banana 2        |
| 48  | `gemini-3.1-flash-lite-image`        | `google/nano-banana-2-lite`     | Google Nano Banana 2 Lite   |
| 49  | `gemini-nano-banana-2.1`             | `google/nano-banana-2.1`        | Google Nano Banana 2.1      |
|     | **Google — Video**                   |                                 |                             |
| 50  | `gemini-omni-1.2-flash`              | `google/omni-flash`             | Google Omni Flash           |
|     | **OpenAI — Image**                   |                                 |                             |
| 51  | `gpt-image-1-mini`                   | `openai/image-1-mini`           | OpenAI Image 1 Mini         |
| 52  | `gpt-image-1.5`                      | `openai/image-1.5`              | OpenAI Image 1.5            |
| 53  | `gpt-image-2`                        | `openai/image-2`                | OpenAI Image 2              |
| 54  | `gpt-image-2.5-sunburst`             | `openai/image-2.5-sunburst`     | OpenAI Image 2.5 Sunburst   |
| 55  | `gpt-image-2.5-flare`                | `openai/image-2.5-flare`        | OpenAI Image 2.5 Flare      |
| 56  | `gpt-image-2.6-sunburst`             | `openai/image-2.6-sunburst`     | OpenAI Image 2.6 Sunburst   |
| 57  | `gpt-image-2.6-flare`                | `openai/image-2.6-flare`        | OpenAI Image 2.6 Flare      |
| 58  | `chatgpt-image-latest`               | `openai/chatgpt-image-latest`   | OpenAI ChatGPT Image Latest |
|     | **Runway — Image**                   |                                 |                             |
| 59  | `gen4_image`                         | `runway/gen-4-image`            | Runway Gen 4 Image          |
| 60  | `gen4_image_turbo`                   | `runway/gen-4-image-turbo`      | Runway Gen 4 Image Turbo    |
|     | **Runway — Video**                   |                                 |                             |
| 61  | `aleph2`                             | `runway/aleph-2`                | Runway Aleph 2              |
| 62  | `gen4.5`                             | `runway/gen-4.5`                | Runway Gen 4.5              |
| 63  | `gen4_turbo`                         | `runway/gen-4-turbo`            | Runway Gen 4 Turbo          |

---

## 1. Overview

### What this is

`semantic-lady` is a local TypeScript SDK for resolving generative media model schemas into one normalized `generation_*` field contract.

It helps BYOK products, workflow builders, and community tools present many provider models through one consistent schema vocabulary without calling BabySea, running a backend, or wrapping provider SDKs.

Different inference providers name the same ideas differently. Semantic Lady exposes a resolved catalog where public API model IDs, provider model IDs, UI names, field names, field types, defaults, enum values, placeholders, and schema tiers are normalized for application code.

Semantic Lady is extracted from the schema work used to make BabySea and BabyChain handle provider growth without hard-coding every UI and request shape by hand. The public SDK exposes the normalized contract and canonical provider model identifiers, not BabySea's private schema compiler or provider payload mapper.

Public OSS behavior is limited to local schema discovery and schema resolution. The package ships model metadata and normalized `generation_*` fields. It does not submit generations, store credentials, call provider APIs, call BabySea APIs, choose providers, price workloads, or manage execution.

Install the SDK, list available image/video models, resolve the schema for the selected model, render fields in your UI, collect user input, then pass that input to your own BYOK provider integration.

### Schema contract

| Surface      | Contract                                                                                                  |
| :----------- | :-------------------------------------------------------------------------------------------------------- |
| Model names  | Stable API names, provider model IDs, and user-facing UI names for pickers and labels.                    |
| Model groups | Separate image and video model arrays, plus one combined array ordered by provider and API name.          |
| Fields       | Normalized `generation_*` names such as `generation_prompt`, `generation_aspect_ratio`, and media inputs. |
| Field shape  | Type, required flag, default, enum values, min/max, placeholder, description, and schema tier.            |
| Schema views | `core`, `advanced`, and `full` views for compact UI controls or complete model forms.                     |

The public package is data plus local resolver helpers. It is safe to use in server-side code, build tools, CLIs, and browser bundles where the generated catalog size is acceptable.

### Terminology

| Term             | Meaning in this package                                                                                 |
| :--------------- | :------------------------------------------------------------------------------------------------------ |
| Semantic model   | One supported image or video model with an API name, UI name, provider, workflows, and resolved schema. |
| API name         | Stable model identifier used by application code.                                                       |
| Provider model   | Canonical provider-side model identifier used by BYOK adapters.                                         |
| UI name          | Human-readable model label for menus and forms.                                                         |
| Normalized field | A provider-neutral field named with the `generation_*` prefix.                                          |
| Core schema      | The fields most users need first, ordered for predictable UI rendering.                                 |
| Advanced schema  | Less common controls, ordered alphabetically after core fields.                                         |
| BYOK             | Bring your own key: your application owns provider credentials and provider execution.                  |

### Boundaries

- Not a hosted API, backend client, or network SDK.
- Not a provider SDK wrapper and not a generation submission tool.
- Not a credential store, proxy, queue, pricing engine, or provider router.
- Not BabySea's private schema compiler, raw provider-doc parser, private alias map, or provider payload mapper.
- Not a replacement for your BYOK integration. It gives your app the normalized schema contract your BYOK integration can consume.

### Core capabilities

What it normalizes. Semantic Lady normalizes model names for APIs, model names for UIs, and provider field shapes into one `generation_*` schema vocabulary. Normalized field names follow the `generation_` prefix convention, for example `generation_prompt`, `generation_aspect_ratio`, `generation_image_url`, `generation_duration`, and `generation_seed`.

Model ordering. The exported model catalog is ordered by inference provider first, then model API name alphabetically. Image and video models are also exported separately for products that need media-type tabs or filters.

Schema tiers. `core` fields are designed for the first screen of a model form. `advanced` fields are available for complete model control. `full` returns both tiers in deterministic order.

BYOK usage. Semantic Lady is meant for BYOK applications. It never asks for provider keys and never sends requests. Use it to decide which fields your app should collect, then map the normalized input inside your own provider adapter.

## 2. Architecture

```text
Private schema source
        |
        v
Resolved public catalog
        |
        v
semantic-lady local SDK
        |
        v
Your BYOK app UI / workflow builder / provider adapter
```

The public SDK exports generated, normalized catalog data and small resolver helpers. Your application remains responsible for provider credentials, provider calls, retries, storage, billing, and moderation policy.

## 3. Quickstart

### Install

```bash
pnpm add semantic-lady
```

```bash
npm install semantic-lady
```

### List models

```typescript
import { SEMANTIC_LADY_IMAGE_MODELS, SEMANTIC_LADY_VIDEO_MODELS, listModelSummaries } from 'semantic-lady';

const models = listModelSummaries();
const imageModelCount = SEMANTIC_LADY_IMAGE_MODELS.length;
const videoModelCount = SEMANTIC_LADY_VIDEO_MODELS.length;

console.log(models[0]?.apiName, models[0]?.providerModel, imageModelCount, videoModelCount);
```

### Resolve a model schema

```typescript
import { getModelSchema } from 'semantic-lady';

const schema = getModelSchema('bfl/flux-2-pro', 'full');

for (const field of schema.fields) {
	console.log(field.name, field.type, field.required ?? false);
}
```

### Build UI controls

```typescript
import { getModelCoreSchema } from 'semantic-lady';

const core = getModelCoreSchema('google/veo-3.1-fast');

const controls = core.fields.map((field) => ({
	key: field.name,
	label: field.description,
	options: field.enum,
	placeholder: field.placeholder,
	required: field.required ?? false,
	type: field.type,
}));
```

## 4. Security and Compliance

The project publishes its trust signals through public GitHub, GitLab, or other CI provider checks so contributors can inspect the actual CI configuration, jobs, and reports.

## 5. Community

Issues, pull requests, design discussion, and security reports should follow [`CONTRIBUTING.md`](CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md), and [`SECURITY.md`](SECURITY.md).

## 6. License

[Apache License 2.0](LICENSE).

## 7. Changelog

See [`CHANGELOG.md`](CHANGELOG.md) to track releases and public contract changes.
