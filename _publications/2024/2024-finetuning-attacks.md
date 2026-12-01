---
title:          "No Two Devils Alike: Unveiling Distinct Mechanisms of Fine-tuning Attacks"
date:           2024-05-25 00:00:00 +0800
selected:       false
pub:            "arXiv preprint"
pub_last:       ' <span class="badge badge-pill badge-publication badge-secondary">Preprint</span>'
pub_date:       "2024"
abstract: >-
  The existing safety alignment of Large Language Models (LLMs) is found fragile and could be easily attacked
  through different strategies, such as through fine-tuning on a few harmful examples or manipulating the
  prefix of the generation results. However, the attack mechanisms of these strategies are still
  underexplored. In this paper, we ask the following question: \textit{while these approaches can all
  significantly compromise safety, do their attack mechanisms exhibit strong similarities?} To answer this
  question, we break down the safeguarding process of an LLM when encountered with harmful instructions into
  three stages: (1) recognizing harmful instructions, (2) generating an initial refusing tone, and (3)
  completing the refusal response. Accordingly, we investigate whether and how different attack strategies
  could influence each stage of this safeguarding process. We utilize techniques such as logit lens and
  activation patching to identify model components that drive specific behavior, and we apply cross-model
  probing to examine representation shifts after an attack. In particular, we analyze the two most
  representative types of attack approaches: Explicit Harmful Attack (EHA) and Identity-Shifting Attack (ISA).
  Surprisingly, we find that their attack mechanisms diverge dramatically. Unlike ISA, EHA tends to
  aggressively target the harmful recognition stage. While both EHA and ISA disrupt the latter two stages, the
  extent and mechanisms of their attacks differ significantly. Our findings underscore the importance of
  understanding LLMs' internal safeguarding process and suggest that diverse defense mechanisms are required
  to effectively cope with various types of attacks.
cover:          /assets/images/covers/finetuning-attacks.jpg
authors:
  - Chak Tou Leong
  - Yi Cheng
  - Kaishuai Xu
  - Jian Wang
  - Hanlin Wang
  - Wenjie Li
links:
  Paper: https://arxiv.org/abs/2405.16229
---
