---
title:          "RADAR: Enhancing Radiology Report Generation with Supplementary Knowledge Injection"
date:           2025-07-01 00:00:00 +0800
selected:       false
pub:            "The 63rd Annual Meeting of the Association for Computational Linguistics (ACL 2025)"
pub_last:       ' <span class="badge badge-pill badge-publication badge-primary">Main Proceedings</span>'
pub_date:       ""
abstract: >-
  Large language models (LLMs) have demonstrated remarkable capabilities in various domains, including
  radiology report generation. Previous approaches have attempted to utilize multimodal LLMs for this task,
  enhancing their performance through the integration of domain-specific knowledge retrieval. However, these
  approaches often overlook the knowledge already embedded within the LLMs, leading to redundant information
  integration. To address this limitation, we propose Radar, a framework for enhancing radiology report
  generation with supplementary knowledge injection. Radar improves report generation by systematically
  leveraging both the internal knowledge of an LLM and externally retrieved information. Specifically, it
  first extracts the model’s acquired knowledge that aligns with expert image-based classification outputs. It
  then retrieves relevant supplementary knowledge to further enrich this information. Finally, by aggregating
  both sources, Radar generates more accurate and informative radiology reports. Extensive experiments on
  MIMIC-CXR, CheXpert-Plus, and IU X-ray demonstrate that our model outperforms state-of-the-art LLMs in both
  language quality and clinical accuracy
cover:          /assets/images/covers/radar.jpg
authors:
  - Wenjun Hou
  - Yi Cheng*
  - Kaishuai Xu*
  - Heng Li
  - Yan Hu
  - Wenjie Li
  - Jiang Liu
links:
  Paper: https://aclanthology.org/2025.acl-long.1279/
  Code: https://github.com/wjhou/Radar
---
