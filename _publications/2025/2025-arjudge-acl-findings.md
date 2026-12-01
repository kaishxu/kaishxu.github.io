---
title:          "Learning to Align Multi-Faceted Evaluation: A Unified and Robust Framework"
date:           2025-07-01 00:00:00 +0800
selected:       false
pub:            "Findings of the Association for Computational Linguistics: ACL 2025"
pub_last:       ' <span class="badge badge-pill badge-publication badge-warning">Findings</span>'
pub_date:       ""
abstract: >-
  Large Language Models (LLMs) are being used more and more extensively for automated evaluation in various
  scenarios. Previous studies have attempted to fine-tune open-source LLMs to replicate the evaluation
  explanations and judgments of powerful proprietary models, such as GPT-4. However, these methods are largely
  limited to text-based analyses under predefined general criteria, resulting in reduced adaptability for
  unseen instructions and demonstrating instability in evaluating adherence to quantitative and structural
  constraints. To address these limitations, we propose a novel evaluation framework, ARJudge, that adaptively
  formulates evaluation criteria and synthesizes both text-based and code-driven analyses to evaluate LLM
  responses. ARJudge consists of two components: a fine-tuned Analyzer that generates multi-faceted evaluation
  analyses and a tuning-free Refiner that combines and refines all analyses to make the final judgment. We
  construct a Composite Analysis Corpus that integrates tasks for evaluation criteria generation alongside
  text-based and code-driven analysis generation to train the Analyzer. Our results demonstrate that ARJudge
  outperforms existing fine-tuned evaluators in effectiveness and robustness. Furthermore, it demonstrates the
  importance of multi-faceted evaluation and code-driven analyses in enhancing evaluation capabilities.
cover:          /assets/images/covers/arjudge.jpg
authors:
  - Kaishuai Xu
  - Tiezheng Yu
  - Yi Cheng
  - Wenjun Hou
  - Liangyou Li
  - Xin Jiang
  - Lifeng Shang
  - Qun Liu
  - Wenjie Li
links:
  Paper: https://aclanthology.org/2025.findings-acl.494/
  Code: https://github.com/kaishxu/ARJudge
---
