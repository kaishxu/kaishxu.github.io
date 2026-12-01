---
title:          "RECAP: Towards Precise Radiology Report Generation via Dynamic Disease Progression Reasoning"
date:           2023-12-01 00:00:00 +0800
selected:       false
pub:            "Findings of the Association for Computational Linguistics: EMNLP 2023"
pub_last:       ' <span class="badge badge-pill badge-publication badge-warning">Findings</span>'
pub_date:       ""
abstract: >-
  Automating radiology report generation can significantly alleviate radiologists’ workloads. Previous
  research has primarily focused on realizing highly concise observations while neglecting the precise
  attributes that determine the severity of diseases (e.g., small pleural effusion). Since incorrect
  attributes will lead to imprecise radiology reports, strengthening the generation process with precise
  attribute modeling becomes necessary. Additionally, the temporal information contained in the historical
  records, which is crucial in evaluating a patient’s current condition (e.g., heart size is unchanged), has
  also been largely disregarded. To address these issues, we propose RECAP, which generates precise and
  accurate radiology reports via dynamic disease progression reasoning. Specifically, RECAP first predicts the
  observations and progressions (i.e., spatiotemporal information) given two consecutive radiographs. It then
  combines the historical records, spatiotemporal information, and radiographs for report generation, where a
  disease progression graph and dynamic progression reasoning mechanism are devised to accurately select the
  attributes of each observation and progression. Extensive experiments on two publicly available datasets
  demonstrate the effectiveness of our model.
cover:          /assets/images/covers/recap.jpg
authors:
  - Wenjun Hou
  - Yi Cheng*
  - Kaishuai Xu*
  - Wenjie Li
  - Jiang Liu
links:
  Paper: https://aclanthology.org/2023.findings-emnlp.140/
  Code: https://github.com/wjhou/Recap
---
