---
title:          "Medical Dialogue Generation via Dual Flow Modeling"
date:           2023-07-01 00:00:00 +0800
selected:       true
pub:            "Findings of the Association for Computational Linguistics: ACL 2023"
pub_last:       ' <span class="badge badge-pill badge-publication badge-warning">Findings</span>'
pub_date:       ""
# semantic_scholar_id: 11ac0b5634a282f1a0da204b98e7473d8b480dfb  # use this to retrieve citation count
abstract: >-
  Medical dialogue systems (MDS) aim to provide patients with medical services, such as diagnosis and
  prescription. Since most patients cannot precisely describe their symptoms, dialogue understanding is
  challenging for MDS. Previous studies mainly addressed this by extracting the mentioned medical entities as
  critical dialogue history information. In this work, we argue that it is also essential to capture the
  transitions of the medical entities and the doctor’s dialogue acts in each turn, as they help the
  understanding of how the dialogue flows and enhance the prediction of the entities and dialogue acts to be
  adopted in the following turn. Correspondingly, we propose a Dual Flow enhanced Medical (DFMed) dialogue
  generation framework. It extracts the medical entities and dialogue acts used in the dialogue history and
  models their transitions with an entity-centric graph flow and a sequential act flow, respectively. We
  employ two sequential models to encode them and devise an interweaving component to enhance their
  interactions. Experiments on two datasets demonstrate that our method exceeds baselines in both automatic
  and manual evaluations.
cover:          /assets/images/covers/dfmed.jpg
authors:
  - Kaishuai Xu
  - Wenjun Hou*
  - Yi Cheng*
  - Jian Wang
  - Wenjie Li
links:
  Paper: https://aclanthology.org/2023.findings-acl.423/
  Code: https://github.com/kaishxu/DFMed
---
