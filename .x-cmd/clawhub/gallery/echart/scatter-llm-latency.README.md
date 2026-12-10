---
name: scatter-llm-latency
title: 主流大模型首答案等待时间与输出速度分布（2026-12 实测）
cat: relation
keywords: 大模型, 首答案, 延迟, llm, latency
styles: 
---
# 主流大模型首答案等待时间与输出速度分布（2026-12 实测）(scatter-llm-latency)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(24,093 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=scatter-llm-latency&d=<参数> ≈ 19100 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `xAxis.name`
- `yAxis.name`
- `series[0].name`
- `series[0].type`
- `series[0].data`
- `series[1].name`
- `series[1].type`
- `series[1].data`
- `series[2].name`
- `series[2].type`
- `series[2].data`
- `legend.data`
- `graphic[0].style.text`
- `graphic[1].style.text`
- `graphic[2].style.text`
- `graphic[3].style.text`
- `graphic[4].style.text`
- `graphic[7].style.text`
- `graphic[8].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "主流大模型首答案等待时间与输出速度分布（2026-12 实测）",
  "xAxis.name": "首答案等待时间 TTFT（秒，对数）",
  "yAxis.name": "输出速度（Tokens/s）",
  "series[0].name": "非推理模型",
  "series[0].type": "scatter",
  "series[0].data": [
    {
      "value": [
        2.87,
        60.2,
        4.8,
        "Qwen3.5 Omni Plus"
      ],
      "name": "Qwen3.5 Omni Plus",
      "symbolSize": 13.8
    },
    {
      "value": [
        4.49,
        98.6,
        3.2,
        "Qwen3.5 122B A10B (Non-reasoning)"
      ],
      "name": "Qwen3.5 122B A10B (Non-reasoning)",
      "symbolSize": 12.2
    },
    {
      "value": [
        1.23,
        74.7,
        0.97,
        "Qwen3 Omni 30B A3B Instruct"
      ],
      "name": "Qwen3 Omni 30B A3B Instruct",
      "symbolSize": 8.9
    },
    {
      "value": [
        2.07,
        58.9,
        5,
        "GPT-6.1 Terra (Non-reasoning)"
      ],
      "name": "GPT-6.1 Terra (Non-reasoning)",
      "symbolSize": 13.9
    },
    {
      "value": [
        2.71,
        129.5,
        0.6,
        "Mistral Small 4 (Non-reasoning)"
      ],
      "name": "Mistral Small 4 (Non-reasoning)",
      "symbolSize": 8.1
    },
    {
      "value": [
        1.38,
        115,
        0.25,
        "Qwen3.5 9B (Non-reasoning)"
      ],
      "name": "Qwen3.5 9B (Non-reasoning)",
      "symbolSize": 7
    },
    {
      "value": [
        1.08,
        105.9,
        1.1,
        "Qwen3 Next 80B A3B Instruct"
      ],
      "name": "Qwen3 Next 80B A3B Instruct",
      "symbolSize": 9.2
    },
    {
      "value": [
        2.51,
        44.6,
        3.6,
        "Qwen3.5 397B A17B (Non-reasoning)"
      ],
      "name": "Qwen3.5 397B A17B (Non-reasoning)",
      "symbolSize": 12.6
    },
    {
      "value": [
        4.77,
        56.6,
        3,
        "Qwen3.8 27B (Non-reasoning)"
      ],
      "name": "Qwen3.8 27B (Non-reasoning)",
      "symbolSize": 11.9
    },
    {
      "value": [
        0.95,
        155.4,
        1.2,
        "DeepSeek V4.1 Flash 1017 (Non-reasoning)"
      ],
      "name": "DeepSeek V4.1 Flash 1017 (Non-reasoning)",
      "symbolSize": 9.4
    },
    {
      "value": [
        1.44,
        101.6,
        0.5,
        "GPT-6 Luna (Non-reasoning)"
      ],
      "name": "GPT-6 Luna (Non-reasoning)",
      "symbolSize": 7.8
    },
    {
      "value": [
        3.2,
        77.4,
        2.25,
        "Qwen3.6 35B A3B (Non-reasoning)"
      ],
      "name": "Qwen3.6 35B A3B (Non-reasoning)",
      "symbolSize": 11
    },
    {
      "value": [
        2.52,
        182,
        0.1,
        "Ministral 3 3B"
      ],
      "name": "Ministral 3 3B",
      "symbolSize": 6.3
    },
    {
      "value": [
        2.97,
        30.5,
        0.8,
        "Qwen3.5 Omni Flash"
      ],
      "name": "Qwen3.5 Omni Flash",
      "symbolSize": 8.6
    },
    {
      "value": [
        1.7,
        95.3,
        0.37,
        "Gemma 4 26B A4B (Non-reasoning)"
      ],
      "name": "Gemma 4 26B A4B (Non-reasoning)",
      "symbolSize": 7.4
    },
    {
      "value": [
        2.22,
        88.5,
        0.2,
        "Ministral 3 14B"
      ],
      "name": "Ministral 3 14B",
      "symbolSize": 6.8
    },
    {
      "value": [
        1.3,
        122.5,
        1,
        "Llama 4 Maverick"
      ],
      "name": "Llama 4 Maverick",
      "symbolSize": 9
    },
    {
      "value": [
        2.29,
        83.8,
        0.15,
        "Ministral 3 8B"
      ],
      "name": "Ministral 3 8B",
      "symbolSize": 6.5
    },
    {
      "value": [
        1.65,
        72,
        0.71,
        "Llama 3.3 Instruct 70B"
      ],
      "name": "Llama 3.3 Instruct 70B",
      "symbolSize": 8.4
    },
    {
      "value": [
        1.14,
        77.4,
        0.6799999999999999,
        "Llama 4 Scout"
      ],
      "name": "Llama 4 Scout",
      "symbolSize": 8.3
    },
    {
      "value": [
        3.53,
        62.3,
        0.4,
        "Gemma 4 31B (Non-reasoning)"
      ],
      "name": "Gemma 4 31B (Non-reasoning)",
      "symbolSize": 7.5
    },
    {
      "value": [
        2.92,
        73.8,
        3.96,
        "DeepSeek V4 Pro 0813 (Non-reasoning)"
      ],
      "name": "DeepSeek V4 Pro 0813 (Non-reasoning)",
      "symbolSize": 13
    },
    {
      "value": [
        1.36,
        69.9,
        1,
        "Qwen3 Coder Next"
      ],
      "name": "Qwen3 Coder Next",
      "symbolSize": 9
    }
  ],
  "series[1].name": "推理模型 Low/Medium 档",
  "series[1].type": "scatter",
  "series[1].data": [
    {
      "value": [
        4.73,
        136,
        10,
        "Claude Sonnet 5.5 (Medium, Default Fallback)"
      ],
      "name": "Claude Sonnet 5.5 (Medium, Default Fallback)",
      "symbolSize": 17.6
    },
    {
      "value": [
        15.2,
        95.3,
        15,
        "Gemini 4 Neon (Low)"
      ],
      "name": "Gemini 4 Neon (Low)",
      "symbolSize": 20.5
    },
    {
      "value": [
        12.48,
        106.9,
        40,
        "Claude Fable 5.2 (Medium, Default Fallback)"
      ],
      "name": "Claude Fable 5.2 (Medium, Default Fallback)",
      "symbolSize": 30.3
    },
    {
      "value": [
        30.62,
        65.5,
        20,
        "Gemini 4 Carbon (Medium)"
      ],
      "name": "Gemini 4 Carbon (Medium)",
      "symbolSize": 22.9
    },
    {
      "value": [
        1.27,
        173.9,
        0.3,
        "gpt-oss-20b (Low)"
      ],
      "name": "gpt-oss-20b (Low)",
      "symbolSize": 7.2
    },
    {
      "value": [
        8.11,
        73.3,
        6,
        "Grok 4.7 (Low)"
      ],
      "name": "Grok 4.7 (Low)",
      "symbolSize": 14.8
    },
    {
      "value": [
        26.09,
        83.2,
        2.1,
        "Mistral Large 4 (Medium)"
      ],
      "name": "Mistral Large 4 (Medium)",
      "symbolSize": 10.8
    },
    {
      "value": [
        24.51,
        99.1,
        15,
        "Gemini 4 Neon (Medium)"
      ],
      "name": "Gemini 4 Neon (Medium)",
      "symbolSize": 20.5
    },
    {
      "value": [
        4.65,
        118,
        0.5,
        "GPT-6 Luna (Medium)"
      ],
      "name": "GPT-6 Luna (Medium)",
      "symbolSize": 7.8
    },
    {
      "value": [
        6.32,
        209.8,
        0.5,
        "Claude Haiku 5.5 (Low)"
      ],
      "name": "Claude Haiku 5.5 (Low)",
      "symbolSize": 7.8
    },
    {
      "value": [
        5.32,
        104.2,
        20,
        "Claude Opus 5.5 (Low, Default Fallback)"
      ],
      "name": "Claude Opus 5.5 (Low, Default Fallback)",
      "symbolSize": 22.9
    },
    {
      "value": [
        8.53,
        72.8,
        20,
        "Gemini 4 Argon (Medium)"
      ],
      "name": "Gemini 4 Argon (Medium)",
      "symbolSize": 22.9
    },
    {
      "value": [
        22.13,
        63,
        3,
        "Qwen3.8 27B (Medium)"
      ],
      "name": "Qwen3.8 27B (Medium)",
      "symbolSize": 11.9
    },
    {
      "value": [
        15.22,
        67.6,
        3,
        "Qwen3.8 27B (Low)"
      ],
      "name": "Qwen3.8 27B (Low)",
      "symbolSize": 11.9
    },
    {
      "value": [
        3.5,
        62,
        10,
        "GPT-6.2 Sol (Medium)"
      ],
      "name": "GPT-6.2 Sol (Medium)",
      "symbolSize": 17.6
    },
    {
      "value": [
        8.3,
        153.9,
        7.5,
        "Gemini 4 Hydrogen (Low)"
      ],
      "name": "Gemini 4 Hydrogen (Low)",
      "symbolSize": 16
    },
    {
      "value": [
        4.8,
        40,
        40,
        "GPT-6.2 Astra (Medium)"
      ],
      "name": "GPT-6.2 Astra (Medium)",
      "symbolSize": 30.3
    },
    {
      "value": [
        2.18,
        60.2,
        10,
        "GPT-6.2 Sol (Low)"
      ],
      "name": "GPT-6.2 Sol (Low)",
      "symbolSize": 17.6
    },
    {
      "value": [
        10.1,
        210.1,
        0.5,
        "Claude Haiku 5.5 (Medium)"
      ],
      "name": "Claude Haiku 5.5 (Medium)",
      "symbolSize": 7.8
    },
    {
      "value": [
        8.99,
        50.3,
        20,
        "Gemini 4 Carbon (Low)"
      ],
      "name": "Gemini 4 Carbon (Low)",
      "symbolSize": 22.9
    },
    {
      "value": [
        3.44,
        131,
        10,
        "Claude Sonnet 5.5 (Low, Default Fallback)"
      ],
      "name": "Claude Sonnet 5.5 (Low, Default Fallback)",
      "symbolSize": 17.6
    },
    {
      "value": [
        2.29,
        106.9,
        0.5,
        "GPT-6 Luna (Low)"
      ],
      "name": "GPT-6 Luna (Low)",
      "symbolSize": 7.8
    },
    {
      "value": [
        5.33,
        61.3,
        5,
        "GPT-6.1 Terra (Medium)"
      ],
      "name": "GPT-6.1 Terra (Medium)",
      "symbolSize": 13.9
    },
    {
      "value": [
        2.95,
        58.1,
        5,
        "GPT-6.1 Terra (Low)"
      ],
      "name": "GPT-6.1 Terra (Low)",
      "symbolSize": 13.9
    },
    {
      "value": [
        1.8,
        190.6,
        0.6,
        "gpt-oss-120b (Low)"
      ],
      "name": "gpt-oss-120b (Low)",
      "symbolSize": 8.1
    },
    {
      "value": [
        5.44,
        74.2,
        4.4,
        "GLM-5.3 (Low)"
      ],
      "name": "GLM-5.3 (Low)",
      "symbolSize": 13.4
    },
    {
      "value": [
        2.89,
        38.6,
        40,
        "GPT-6.2 Astra (Low)"
      ],
      "name": "GPT-6.2 Astra (Low)",
      "symbolSize": 30.3
    },
    {
      "value": [
        9.06,
        107.7,
        40,
        "Claude Fable 5.2 (Low, Default Fallback)"
      ],
      "name": "Claude Fable 5.2 (Low, Default Fallback)",
      "symbolSize": 30.3
    },
    {
      "value": [
        15.14,
        101.1,
        20,
        "Claude Opus 5.5 (Medium, Default Fallback)"
      ],
      "name": "Claude Opus 5.5 (Medium, Default Fallback)",
      "symbolSize": 22.9
    },
    {
      "value": [
        12.38,
        163.6,
        7.5,
        "Gemini 4 Hydrogen (Medium)"
      ],
      "name": "Gemini 4 Hydrogen (Medium)",
      "symbolSize": 16
    }
  ],
  "series[2].name": "推理模型 High/Max 档",
  "series[2].type": "scatter",
  "series[2].data": [
    {
      "value": [
        92.61,
        52.4,
        0.5,
        "GLM-5.3-Flash (Max)"
      ],
      "name": "GLM-5.3-Flash (Max)",
      "symbolSize": 7.8
    },
    {
      "value": [
        15.56,
        126.6,
        0.5,
        "GPT-6 Luna (Xhigh)"
      ],
      "name": "GPT-6 Luna (Xhigh)",
      "symbolSize": 7.8
    },
    {
      "value": [
        20.29,
        217.7,
        0.5,
        "Claude Haiku 5.5 (High)"
      ],
      "name": "Claude Haiku 5.5 (High)",
      "symbolSize": 7.8
    },
    {
      "value": [
        10.98,
        132.3,
        10,
        "Claude Sonnet 5.5 (High, Default Fallback)"
      ],
      "name": "Claude Sonnet 5.5 (High, Default Fallback)",
      "symbolSize": 17.6
    },
    {
      "value": [
        29.72,
        78.9,
        6,
        "Grok 4.7 (High)"
      ],
      "name": "Grok 4.7 (High)",
      "symbolSize": 14.8
    },
    {
      "value": [
        44.54,
        63.8,
        10,
        "GPT-6.2 Sol (Xhigh)"
      ],
      "name": "GPT-6.2 Sol (Xhigh)",
      "symbolSize": 17.6
    },
    {
      "value": [
        368.36,
        114.8,
        20,
        "Claude Opus 5.5 (Max, Default Fallback)"
      ],
      "name": "Claude Opus 5.5 (Max, Default Fallback)",
      "symbolSize": 22.9
    },
    {
      "value": [
        9.95,
        205.5,
        4.25,
        "Muse Spark Open (Xhigh)"
      ],
      "name": "Muse Spark Open (Xhigh)",
      "symbolSize": 13.2
    },
    {
      "value": [
        20.8,
        150.6,
        0.22,
        "gpt-oss-20b (High)"
      ],
      "name": "gpt-oss-20b (High)",
      "symbolSize": 6.9
    },
    {
      "value": [
        14.53,
        77.8,
        20,
        "Muse Wonder (High)"
      ],
      "name": "Muse Wonder (High)",
      "symbolSize": 22.9
    },
    {
      "value": [
        47.2,
        225,
        0.5,
        "Claude Haiku 5.5 (Xhigh)"
      ],
      "name": "Claude Haiku 5.5 (Xhigh)",
      "symbolSize": 7.8
    },
    {
      "value": [
        11.04,
        93.5,
        1.2,
        "Muse Glimmer (High)"
      ],
      "name": "Muse Glimmer (High)",
      "symbolSize": 9.4
    },
    {
      "value": [
        60,
        39.2,
        40,
        "GPT-6.2 Astra (Xhigh)"
      ],
      "name": "GPT-6.2 Astra (Xhigh)",
      "symbolSize": 30.3
    },
    {
      "value": [
        217.67,
        109.3,
        40,
        "Claude Fable 5.2 (Max, Default Fallback)"
      ],
      "name": "Claude Fable 5.2 (Max, Default Fallback)",
      "symbolSize": 30.3
    },
    {
      "value": [
        48.41,
        77,
        6,
        "Grok 4.7 (Xhigh)"
      ],
      "name": "Grok 4.7 (Xhigh)",
      "symbolSize": 14.8
    },
    {
      "value": [
        38.77,
        94,
        14,
        "GPT-5.3 Codex (Xhigh)"
      ],
      "name": "GPT-5.3 Codex (Xhigh)",
      "symbolSize": 20
    },
    {
      "value": [
        58.63,
        139.2,
        0.5,
        "GPT-6 Luna (Max)"
      ],
      "name": "GPT-6 Luna (Max)",
      "symbolSize": 7.8
    },
    {
      "value": [
        199.99,
        40.2,
        40,
        "GPT-6.2 Astra (Max)"
      ],
      "name": "GPT-6.2 Astra (Max)",
      "symbolSize": 30.3
    },
    {
      "value": [
        69.56,
        108.5,
        40,
        "Claude Fable 5.2 (Xhigh, Default Fallback)"
      ],
      "name": "Claude Fable 5.2 (Xhigh, Default Fallback)",
      "symbolSize": 30.3
    },
    {
      "value": [
        42.06,
        161.6,
        1.32,
        "DeepSeek V4 Flash Vision (Max)"
      ],
      "name": "DeepSeek V4 Flash Vision (Max)",
      "symbolSize": 9.6
    },
    {
      "value": [
        4.55,
        351.3,
        0.5,
        "Muse Ember (Xhigh)"
      ],
      "name": "Muse Ember (Xhigh)",
      "symbolSize": 7.8
    },
    {
      "value": [
        68.03,
        102.3,
        15,
        "Gemini 4 Neon (Xhigh)"
      ],
      "name": "Gemini 4 Neon (Xhigh)",
      "symbolSize": 20.5
    },
    {
      "value": [
        209.13,
        245.8,
        0.5,
        "Claude Haiku 5.5 (Max)"
      ],
      "name": "Claude Haiku 5.5 (Max)",
      "symbolSize": 7.8
    },
    {
      "value": [
        9.49,
        122,
        0.5,
        "GPT-6 Luna (High)"
      ],
      "name": "GPT-6 Luna (High)",
      "symbolSize": 7.8
    },
    {
      "value": [
        78.11,
        75.7,
        3.96,
        "DeepSeek V4 Pro 0813 (Max)"
      ],
      "name": "DeepSeek V4 Pro 0813 (Max)",
      "symbolSize": 13
    },
    {
      "value": [
        77,
        60,
        20,
        "Gemini 4 Carbon (High)"
      ],
      "name": "Gemini 4 Carbon (High)",
      "symbolSize": 22.9
    },
    {
      "value": [
        29.5,
        142,
        10,
        "Claude Sonnet 5.5 (Xhigh, Default Fallback)"
      ],
      "name": "Claude Sonnet 5.5 (Xhigh, Default Fallback)",
      "symbolSize": 17.6
    },
    {
      "value": [
        30.18,
        96.9,
        15,
        "Gemini 4 Neon (High)"
      ],
      "name": "Gemini 4 Neon (High)",
      "symbolSize": 20.5
    },
    {
      "value": [
        107.73,
        63.6,
        10,
        "GPT-6.2 Sol (Max)"
      ],
      "name": "GPT-6.2 Sol (Max)",
      "symbolSize": 17.6
    },
    {
      "value": [
        109.46,
        66.8,
        3,
        "Qwen3.8 27B (Xhigh)"
      ],
      "name": "Qwen3.8 27B (Xhigh)",
      "symbolSize": 11.9
    },
    {
      "value": [
        191.33,
        64,
        5,
        "GPT-6.1 Terra (Max)"
      ],
      "name": "GPT-6.1 Terra (Max)",
      "symbolSize": 13.9
    },
    {
      "value": [
        268.44,
        151,
        10,
        "Claude Sonnet 5.5 (Max, Default Fallback)"
      ],
      "name": "Claude Sonnet 5.5 (Max, Default Fallback)",
      "symbolSize": 17.6
    },
    {
      "value": [
        19.74,
        172.4,
        1.2,
        "DeepSeek V4.1 Flash 1017 (High)"
      ],
      "name": "DeepSeek V4.1 Flash 1017 (High)",
      "symbolSize": 9.4
    },
    {
      "value": [
        70.35,
        79.9,
        4.4,
        "GLM-5.3 (Max)"
      ],
      "name": "GLM-5.3 (Max)",
      "symbolSize": 13.4
    },
    {
      "value": [
        15.37,
        60.2,
        10,
        "GPT-6.2 Sol (High)"
      ],
      "name": "GPT-6.2 Sol (High)",
      "symbolSize": 17.6
    },
    {
      "value": [
        36.66,
        77.9,
        20,
        "Gemini 4 Argon (High)"
      ],
      "name": "Gemini 4 Argon (High)",
      "symbolSize": 22.9
    },
    {
      "value": [
        46.08,
        169.3,
        7.5,
        "Gemini 4 Hydrogen (Xhigh)"
      ],
      "name": "Gemini 4 Hydrogen (Xhigh)",
      "symbolSize": 16
    },
    {
      "value": [
        17.22,
        168.2,
        7.5,
        "Gemini 4 Hydrogen (High)"
      ],
      "name": "Gemini 4 Hydrogen (High)",
      "symbolSize": 16
    },
    {
      "value": [
        6.07,
        350.7,
        0.5,
        "Muse Ember (Max)"
      ],
      "name": "Muse Ember (Max)",
      "symbolSize": 7.8
    },
    {
      "value": [
        78.53,
        107.8,
        20,
        "Claude Opus 5.5 (Xhigh, Default Fallback)"
      ],
      "name": "Claude Opus 5.5 (Xhigh, Default Fallback)",
      "symbolSize": 22.9
    },
    {
      "value": [
        36.92,
        64.7,
        5,
        "GPT-6.1 Terra (Xhigh)"
      ],
      "name": "GPT-6.1 Terra (Xhigh)",
      "symbolSize": 13.9
    },
    {
      "value": [
        60.91,
        78.5,
        3.96,
        "DeepSeek V4 Pro 0813 (High)"
      ],
      "name": "DeepSeek V4 Pro 0813 (High)",
      "symbolSize": 13
    },
    {
      "value": [
        12.33,
        62.6,
        5,
        "GPT-6.1 Terra (High)"
      ],
      "name": "GPT-6.1 Terra (High)",
      "symbolSize": 13.9
    },
    {
      "value": [
        47.37,
        92.2,
        2.1,
        "Mistral Large 4 (High)"
      ],
      "name": "Mistral Large 4 (High)",
      "symbolSize": 10.8
    },
    {
      "value": [
        8.3,
        189.5,
        0.6,
        "gpt-oss-120b (High)"
      ],
      "name": "gpt-oss-120b (High)",
      "symbolSize": 8.1
    },
    {
      "value": [
        46.05,
        166.6,
        1.2,
        "DeepSeek V4.1 Flash 1017 (Max)"
      ],
      "name": "DeepSeek V4.1 Flash 1017 (Max)",
      "symbolSize": 9.4
    },
    {
      "value": [
        25.7,
        104.6,
        20,
        "Claude Opus 5.5 (High, Default Fallback)"
      ],
      "name": "Claude Opus 5.5 (High, Default Fallback)",
      "symbolSize": 22.9
    },
    {
      "value": [
        24.36,
        107.5,
        40,
        "Claude Fable 5.2 (High, Default Fallback)"
      ],
      "name": "Claude Fable 5.2 (High, Default Fallback)",
      "symbolSize": 30.3
    },
    {
      "value": [
        24.29,
        39.8,
        40,
        "GPT-6.2 Astra (High)"
      ],
      "name": "GPT-6.2 Astra (High)",
      "symbolSize": 30.3
    },
    {
      "value": [
        32.66,
        78.9,
        20,
        "Muse Wonder (Max)"
      ],
      "name": "Muse Wonder (Max)",
      "symbolSize": 22.9
    }
  ],
  "legend.data": [
    "非推理模型",
    "推理模型 Low/Medium 档",
    "推理模型 High/Max 档"
  ],
  "graphic[0].style.text": "数据来源：Artificial Analysis 基准实测（2026-12-01）；首答案等待时间含推理模型的思考阶段",
  "graphic[1].style.text": "气泡大小 = 输出单价（美元/百万 Tokens）",
  "graphic[2].style.text": "实时交互体感阈值 5s",
  "graphic[3].style.text": "Muse Ember Xhigh/Max 档",
  "graphic[4].style.text": "351 t/s，输出价 $0.5/M",
  "graphic[7].style.text": "Claude Opus 5.5",
  "graphic[8].style.text": "Max 档等待 368s"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=scatter-llm-latency&d=<把上面那份 JSON 百分号编码>
```
