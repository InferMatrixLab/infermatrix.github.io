'use strict';
(() => {
 const zh = Object.fromEntries([...document.querySelectorAll('[data-rsi-i18n]')].map(el=>[el.dataset.rsiI18n,el.textContent]));
 const en = {
   navRecipe: 'Recipes ↗',
   kicker: 'FROM BOTTLENECKS TO VERIFIABLE PROGRESS',
   title: 'Make every lesson reusable.',
   intro: 'A CLI workbench for inference optimization with coding agents. Connect profiling, repeated experiments, quality gates and reusable knowledge.',
   profile: '01 / Profile',
   compare: '02 / Experiment & verify',
   learn: '03 / Learn & reuse',
   repo: 'Explore InferRSI',
   template: 'Engine delivery template ↗',
   scope: 'You drive profiling and code changes; InferRSI runs and evaluates the benchmark and validation commands you provide.',
   existingCases: 'Existing engine optimizations · Case studies',
   deepseekContext: 'Ascend 910C · 128K input / 1K output',
   deepseekMetric: 'throughput per decode card',
   deepseekNote: 'At up to 1,152 concurrent requests, tuning raised throughput from 1,223 to 2,330 token/s. Mean output-token time rose from 21.75 to 35.41 ms.',
   hy4Context: '8 × Ascend 950DT · LongBench v2',
   hy4Metric: 'time per output token',
   hy4Note: 'Across 20 long requests run one at a time, the median fell from 11.44 ms at baseline to 3.76 ms in round 41.',
   imageContext: '4 × Ascend 910B1 · 4,736 × 3,552',
   imageMetric: 'text-to-image latency',
   imageNote: 'Median time per image fell from 16.93 s with stock settings to 10.99 s after tuning the same service version.',
   videoContext: '8 × Ascend 910B1 · 5 s video with audio',
   videoMetric: 'end-to-end latency',
   videoNote: 'With one request and 50 denoising steps, Cache-DiT cut mean latency from 407.27 to 108.12 s. All 14 audio/video quality checks passed.',
   runReport: 'Benchmark results ↗',
   round41: 'Round 41 results ↗',
   recipesTitle: 'Find a starting point for your model and hardware.',
   recipesDesc: 'Visit the dedicated Recipes catalog for deployment recipes, supported environments and linked evidence. Open to everyone, with no sign-in required.',
   dedicatedTitle: 'Dedicated engines · In practice',
   authorResults: 'Authors’ benchmark results ↗',
   ttsContext: 'Ascend 910B1 · 1.7B · BF16',
   ttsMetric: 'audio throughput vs vLLM-Omni at concurrency 1',
   ttsNote: 'At concurrency 64 the ratio was 2.41×. Three-run means with a patched baseline.',
   dramaContext: 'NVIDIA B300 · Streaming text-to-speech',
   dramaMetric: 'audio throughput vs vLLM-Omni at concurrency 1',
   dramaNote: 'At concurrency 64 the engines tied. One of three baseline runs timed out. The all-concurrency target was missed.',
   minicpmContext: 'Measured on NVIDIA L20X · H200 target unverified',
   minicpmMetric: 'audio throughput vs vLLM-Omni at concurrency 1',
   minicpmNote: 'At concurrency 32 the ratio was 5.98×. One of 190 r11 chunks exceeded the HiFT error bound. Speech quality is unverified and the overall 2× target was missed.',
   h3Context: 'Apple M5 Max · 768×448 · 49 frames',
   h3Metric: 'warm video generation speedup vs h3.c',
   h3Note: 'Both engines ran the original H3 at 20 steps. Warm latency per clip fell from 73.30 s with h3.c to 29.89 s.'
 };
 function translate(){const copy=document.documentElement.lang.startsWith('zh')?zh:en;document.querySelectorAll('[data-rsi-i18n]').forEach(el=>{el.textContent=copy[el.dataset.rsiI18n]||zh[el.dataset.rsiI18n];});}
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});translate();
})();
