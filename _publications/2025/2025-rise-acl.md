---
title:          "Subtle Errors in Reasoning: Preference Learning via Error-injected Self-editing"
date:           2025-07-01 00:00:00 +0800
selected:       true
pub:            "The 63rd Annual Meeting of the Association for Computational Linguistics (ACL 2025)"
pub_last:       ' <span class="badge badge-pill badge-publication badge-primary">Main Proceedings</span>'
pub_date:       ""
abstract: >-
  Large Language Models (LLMs) have exhibited strong mathematical reasoning prowess, tackling tasks ranging
  from basic arithmetic to advanced competition-level problems. However, frequently occurring subtle yet
  critical errors, such as miscalculations or incorrect substitutions, limit the LLMs’ full potential.
  Existing studies to improve mathematical ability typically involve applying preference learning to step-wise
  solution pairs. Although these methods leverage samples of varying granularity to mitigate reasoning errors,
  they overlook critical subtle errors. In this work, we propose a novel preference learning framework called
  eRror-Injected Self-Editing (RISE), which injects predefined subtle errors into pivotal tokens in reasoning
  or computation steps to construct hard pairs for error mitigation. In detail, RISE uses the LLM itself to
  edit a small number of tokens in the solution, injecting designed subtle errors. Then, pairs composed of
  self-edited solutions and their corresponding correct ones, along with pairs of correct and incorrect
  solutions obtained through sampling, are used together for subtle error-aware DPO training. Compared with
  other preference learning methods, RISE further refines the training objective without requiring
  fine-grained sampling or preference annotation. Extensive experiments validate the effectiveness of RISE,
  with preference learning on Qwen2-7B-Instruct yielding notable improvements of 3.0% on GSM8K and 7.9% on
  MATH with only 4.5K training samples. Moreover, the effect of error mitigation extends from mathematical
  reasoning to logical reasoning and code generation.
cover:          /assets/images/covers/rise.jpg
authors:
  - Kaishuai Xu
  - Tiezheng Yu
  - Wenjun Hou
  - Yi Cheng
  - Chak Tou Leong
  - Liangyou Li
  - Xin Jiang
  - Lifeng Shang
  - Qun Liu
  - Wenjie Li
links:
  Paper: https://aclanthology.org/2025.acl-long.1506/
  Code: https://github.com/kaishxu/RISE
---
