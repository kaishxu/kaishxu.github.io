---
title:          "RAR^2: Retrieval-Augmented Medical Reasoning via Thought-Driven Retrieval"
title_html:     "RAR<sup>2</sup>: Retrieval-Augmented Medical Reasoning via Thought-Driven Retrieval"
date:           2025-11-01 00:00:00 +0800
selected:       true
pub:            "Findings of the Association for Computational Linguistics: EMNLP 2025"
pub_last:       ' <span class="badge badge-pill badge-publication badge-warning">Findings</span>'
pub_date:       ""
abstract: >-
  Large Language Models (LLMs) have shown promising performance on diverse medical benchmarks, highlighting
  their potential in supporting real-world clinical tasks. Retrieval-Augmented Generation (RAG) has emerged as
  a key approach for mitigating knowledge gaps and hallucinations by incorporating external medical
  information. However, RAG still struggles with complex medical questions that require intensive reasoning,
  as surface-level input often fails to reflect the true knowledge needs of the task. Existing methods
  typically focus on refining queries without explicitly modeling the reasoning process, limiting their
  ability to retrieve and integrate clinically relevant knowledge. In this work, we propose RAR<span
  class=tex-math><sup>2</sup></span>, a joint learning framework that improves both Reasoning-Augmented
  Retrieval and Retrieval-Augmented Reasoning. RAR<span class=tex-math><sup>2</sup></span> constructs a
  thought process to uncover implicit knowledge requirements and uses it to guide retrieval and answer
  generation. We build a training dataset of mixed preference pairs and apply Direct Preference Optimization
  (DPO) to train the model. Moreover, we design two test-time scaling strategies to explore the boundaries of
  our framework. Experiments demonstrate the effectiveness of RAR<span class=tex-math><sup>2</sup></span>
  across several biomedical question answering datasets, outperforming RAG baselines with or without
  fine-tuning.
cover:          /assets/images/covers/rar2.jpg
authors:
  - Kaishuai Xu
  - Wenjun Hou*
  - Yi Cheng*
  - Wenjie Li
links:
  Paper: https://arxiv.org/abs/2509.22713
---
