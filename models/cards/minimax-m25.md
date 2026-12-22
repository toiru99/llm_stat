---
type: Model
title: MiniMax-M2.5
creator: MiniMax
license: Open
intelligence_index: None
price_blended_usd_1m: 0.222
output_speed_tps: 52.178054470704154
context_window: 204800
status: past
size_class: Large
params_b: 230
is_reasoning: true
radar:
  knowledge: { s: 61.0, z: 0.69, r: 60.4, estimated: false }  # 전문 지식
  reasoning: { s: 38.9, z: 0.18, r: 52.7, estimated: false }  # 추론
  coding: { s: 52.9, z: 0.4, r: 56.0, estimated: false }  # 코딩
  agentic: { s: 74.5, z: 0.92, r: 63.8, estimated: false }  # 에이전트
  trust: { s: null, z: null, r: null, estimated: false }  # 신뢰성
  multimodal: { s: null, z: null, r: null, estimated: false }  # 멀티모달
  long_context: { s: 82.7, z: 0.77, r: 61.5, estimated: false }  # 긴문맥
  instruction: { s: 83.6, z: 1.38, r: 70.7, estimated: false }  # 지시 따르기
sources:
  - type: leaderboard
    title: Artificial Analysis — MiniMax-M2.5
    url: https://artificialanalysis.ai/leaderboards/models
updated: 2026-12-22
timestamp: 2026-12-22T00:00:00Z
---

# MiniMax-M2.5

MiniMax · Open · Large(230B) · 컨텍스트 204k · 종합지능 **None** · ⚠️ past(구세대)

## 강점 / 약점 (평균 대비)
- **강점**: 지시 따르기, 에이전트
- **약점**: 코딩, 추론

## 실용 지표
`입력 $0.3 · 출력 $1.2 · 혼합 $0.222/1M · 52.178054470704154 t/s · TTFT 3.152107927700035s · 204k ctx`

## 레이더 8축 (평균=50 기준선)

| 축 | 점수(r) | 평균대비(z) | 상태 | 구성 벤치마크(원점수) |
|---|---|---|---|---|
| 전문 지식 | 60.4 | +0.69 | 실측 | [[gpqa-diamond]] 84.8485%×0.4, [[humanitys-last-exam]] 20.5283%×0.3 |
| 추론 | 52.7 | +0.18 | 실측 | [[critpt]] 1.14286%×1.0, [[gpqa-diamond]] 84.8485%×1.0, [[humanitys-last-exam]] 20.5283%×1.0 |
| 코딩 | 56.0 | +0.4 | 실측 | [[terminal-bench]] 34.8485%×0.5 |
| 에이전트 | 63.8 | +0.92 | 실측 | [[tau2-bench]] 95.3216%×1.0, [[terminal-bench]] 34.8485%×1.0 |
| 신뢰성 | — | — | 측정 안 됨 | — |
| 멀티모달 | — | — | 측정 안 됨 | — |
| 긴문맥 | 61.5 | +0.77 | 실측 | [[aa-lcr]] 73.3333%×1.0 |
| 지시 따르기 | 70.7 | +1.38 | 실측 | [[ifbench]] 71.6327%×1.0 |

> 구형 8축에서 r=50은 해당 축 실측 모델의 평균입니다. 측정값이 없는 축은 비웁니다.

## 출처
출처: [artificialanalysis.ai](https://artificialanalysis.ai/leaderboards/models)
