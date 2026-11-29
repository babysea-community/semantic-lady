import assert from 'node:assert/strict';
import test from 'node:test';

import {
  SEMANTIC_LADY_IMAGE_MODELS,
  SEMANTIC_LADY_MODELS,
  SEMANTIC_LADY_VIDEO_MODELS,
  getModel as getModelUnsafe,
  getModelSchema,
  listModelNames,
  listModelSummaries,
  listModels,
  resolveModelSchema,
} from '../dist/index.js';

/**
 * @param {string} modelName
 * @returns {import('../dist/index.js').SemanticLadyModel}
 */
function getModel(modelName) {
  const model = getModelUnsafe(modelName);
  assert.ok(model);
  return model;
}

const forbiddenFieldNames = new Set([
  'generation_audio_setting',
  'generation_count',
  'generation_enhance_prompt',
  'generation_generate_audio',
  'generation_guidance_scale',
  'generation_mask_file',
  'generation_max_images',
  'generation_num_inference_steps',
  'generation_prompt_strength',
  'generation_ratio',
  'generation_raw_mode',
  'generation_sequential_max_images',
  'generation_thinking_mode',
]);

test('publishes the resolved local schema catalog', () => {
  assert.equal(listModelNames().length, 71);
  assert.equal(SEMANTIC_LADY_MODELS.length, 71);
  assert.equal(SEMANTIC_LADY_IMAGE_MODELS.length, 44);
  assert.equal(SEMANTIC_LADY_VIDEO_MODELS.length, 27);

  const qwen = getModel('qwen/image-3-pro');

  assert.equal(qwen.uiName, 'Image 3 Pro');
  assert.equal(qwen.kind, 'image');
  assert.equal(qwen.providerModel, 'qwen-image-3.0-pro');
  assert.ok(qwen.schema.every((field) => field.name.startsWith('generation_')));
});

test('publishes doc-backed model-specific schemas', () => {
  /** @param {string} modelName @param {string} fieldName */
  const field = (modelName, fieldName) =>
    getModelSchema(modelName).fields.find((entry) => entry.name === fieldName);
  /** @param {string} modelName */
  const fieldNames = (modelName) =>
    getModelSchema(modelName).fields.map((entry) => entry.name);

  assert.ok(fieldNames('wan/2.7-image').includes('generation_size'));
  assert.ok(fieldNames('wan/2.7-image-pro').includes('generation_size'));
  assert.ok(!fieldNames('wan/2.7-image').includes('generation_resolution'));
  assert.ok(!fieldNames('wan/2.7-image-pro').includes('generation_resolution'));
  assert.equal(field('wan/2.7-image-pro', 'generation_output_number')?.max, 12);
  assert.ok(!fieldNames('wan/2.7-image-pro').includes('generation_max_images'));
  assert.ok(fieldNames('bytedance/seedream-4').includes('generation_size'));
  assert.ok(
    !fieldNames('bytedance/seedream-4').includes('generation_resolution'),
  );
  assert.ok(!fieldNames('google/nano-banana').includes('generation_thinking'));
  assert.ok(
    field('google/nano-banana-2', 'generation_aspect_ratio')?.enum?.includes('1:8'),
  );
  assert.ok(fieldNames('z/image-turbo').includes('generation_size'));
  assert.ok(!fieldNames('z/image-turbo').includes('generation_aspect_ratio'));
  assert.ok(
    !fieldNames('runway/gen-4-turbo').includes('generation_input_video_file'),
  );
  assert.ok(!fieldNames('runway/aleph-2').includes('generation_duration'));
  assert.deepEqual(field('google/omni-flash', 'generation_duration')?.max, 15);
  assert.ok(!fieldNames('google/omni-flash').includes('generation_negative_prompt'));
  assert.ok(fieldNames('bfl/flux-2-pro').includes('generation_seed'));
  assert.ok(fieldNames('bfl/flux-2-flex').includes('generation_seed'));
  assert.equal(field('bfl/flux-2-pro', 'generation_seed')?.default, undefined);
  assert.equal(field('bfl/flux-2-flex', 'generation_seed')?.default, undefined);
});

test('publishes workflow roles from primary media inputs', () => {
  assert.deepEqual(getModel('runway/aleph-2').workflows, ['video-to-video']);
  assert.deepEqual(getModel('happyhorse/1.0-video-edit').workflows, [
    'video-to-video',
  ]);
  assert.deepEqual(getModel('wan/2.7-videoedit').workflows, [
    'video-to-video',
  ]);
  assert.deepEqual(getModel('happyhorse/1.0-r2v').workflows, ['image-to-video']);
  assert.deepEqual(getModel('wan/2.7-r2v').workflows, ['image-to-video']);
  assert.deepEqual(getModel('wan/2.7-t2v').workflows, ['text-to-video']);
  assert.deepEqual(getModel('wan/2.2-animate-mix').workflows, ['animation']);
  assert.deepEqual(getModel('wan/2.2-animate-move').workflows, ['animation']);
});

test('does not publish generated example metadata', () => {
  for (const model of listModels()) {
    for (const field of model.schema) {
      assert.equal(Object.hasOwn(field, 'example'), false, `${model.apiName}.${field.name}`);
    }
  }
});

test('does not publish removed semantic field names', () => {
  for (const model of listModels()) {
    for (const field of model.schema) {
      assert.equal(
        forbiddenFieldNames.has(field.name),
        false,
        `${model.apiName} publishes ${field.name}`,
      );
    }
  }
});

test('orders models by inference provider and API name', () => {
  const sorted = listModels()
    .map((model) => `${model.provider}:${model.apiName}`)
    .sort((a, b) => a.localeCompare(b));

  assert.deepEqual(
    listModels().map((model) => `${model.provider}:${model.apiName}`),
    sorted,
  );
});

test('publishes provider model ids without private aliases', () => {
  const providerModelIds = new Set();

  for (const model of listModels()) {
    assert.equal(Object.hasOwn(model, 'aliases'), false);
    assert.equal(typeof model.providerModel, 'string');
    assert.ok(model.providerModel.length > 0);
    assert.equal(providerModelIds.has(model.providerModel), false);
    providerModelIds.add(model.providerModel);
    assert.equal(
      model.schema.some((field) => Object.hasOwn(field, 'aliases')),
      false,
    );
  }

  assert.equal(providerModelIds.size, 71);
  assert.equal(
    getModelSchema('google/omni-flash').model.providerModel,
    'gemini-omni-1.2-flash',
  );
});

test('resolves schema views locally', () => {
  const full = getModelSchema('runway/gen-4.5');
  const core = getModelSchema('runway/gen-4.5', 'core');
  const advanced = resolveModelSchema('runway/gen-4.5', 'advanced');

  assert.equal(full.view, 'full');
  assert.ok(full.fields.length > core.fields.length);
  assert.ok(core.fields.every((field) => field.tier === 'core'));
  assert.ok(advanced.every((field) => field.tier === 'advanced'));
  assert.ok(
    full.fields.some(
      (field) => field.name === 'generation_prores_profile',
    ),
  );
});

test('publishes lightweight summaries without schemas', () => {
  const summary = listModelSummaries()[0];

  assert.ok(summary);

  assert.equal(Object.hasOwn(summary, 'schema'), false);
  assert.equal(typeof summary.apiName, 'string');
  assert.equal(typeof summary.providerModel, 'string');
});
