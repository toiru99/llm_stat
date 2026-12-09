---
type: Model
title: Ministral 3 8B
creator: Mistral
license: Open
intelligence_index: None
price_blended_usd_1m: 0.0555
output_speed_tps: 84.6322336442229
context_window: 256000
status: current
size_class: Small
params_b: 8
is_reasoning: false
radar:
  knowledge: { s: 26.5, z: -0.99, r: 35.2, estimated: false }  # 전문 지식
  reasoning: { s: 15.8, z: -0.96, r: 35.6, estimated: false }  # 추론
  coding: { s: 17.4, z: -0.8, r: 38.0, estimated: false }  # 코딩
  agentic: { s: 17.0, z: -1.06, r: 34.0, estimated: false }  # 에이전트
  trust: { s: null, z: null, r: null, estimated: false }  # 신뢰성
  multimodal: { s: 41.9, z: -1.52, r: 27.1, estimated: false }  # 멀티모달
  long_context: { s: 28.9, z: -0.88, r: 36.8, estimated: false }  # 긴문맥
  instruction: { s: 23.9, z: -1.11, r: 33.4, estimated: false }  # 지시 따르기
sources:
  - type: leaderboard
    title: Artificial Analysis — Ministral 3 8B
    url: https://artificialanalysis.ai/leaderboards/models
updated: 2026-12-09
timestamp: 2026-12-09T00:00:00Z
---

# Ministral 3 8B

Mistral · Open · Small(8B) · 컨텍스트 256k · 종합지능 **None**

## 강점 / 약점 (평균 대비)
- **강점**: 코딩, 긴문맥
- **약점**: 지시 따르기, 멀티모달

## 실용 지표
`입력 $0.15 · 출력 $0.15 · 혼합 $0.0555/1M · 84.6322336442229 t/s · TTFT 1.92506837506619s · 256k ctx`

## 레이더 8축 (평균=50 기준선)

| 축 | 점수(r) | 평균대비(z) | 상태 | 구성 벤치마크(원점수) |
|---|---|---|---|---|
| 전문 지식 | 35.2 | -0.99 | 실측 | [[gpqa-diamond]] 47.0707%×0.4, [[humanitys-last-exam]] 4.26321%×0.3 |
| 추론 | 35.6 | -0.96 | 실측 | [[critpt]] 0%×1.0, [[gpqa-diamond]] 47.0707%×1.0, [[humanitys-last-exam]] 4.26321%×1.0 |
| 코딩 | 38.0 | -0.8 | 실측 | [[scicode]] 20.7176%×1.0, [[terminal-bench]] 4.54545%×0.5 |
| 에이전트 | 34.0 | -1.06 | 실측 | [[gdpval]] 223.81 Elo×1.0, [[tau2-bench]] 26.6082%×1.0, [[tau3-banking]] 3.71134%×1.0, [[terminal-bench]] 4.54545%×1.0 |
| 신뢰성 | — | — | 측정 안 됨 | — |
| 멀티모달 | 27.1 | -1.52 | 실측 | [[mmmu-pro]] 45.9538%×1.0 |
| 긴문맥 | 36.8 | -0.88 | 실측 | [[aa-lcr]] 25.6667%×1.0 |
| 지시 따르기 | 33.4 | -1.11 | 실측 | [[ifbench]] 29.1156%×1.0 |

> 구형 8축에서 r=50은 해당 축 실측 모델의 평균입니다. 측정값이 없는 축은 비웁니다.

## 출처
출처: [artificialanalysis.ai](https://artificialanalysis.ai/leaderboards/models)
