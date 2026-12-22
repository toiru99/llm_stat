---
type: Model
title: Claude Opus 5.5 (medium)
creator: Anthropic
license: Proprietary
intelligence_index: 44.7075793419515
price_blended_usd_1m: 2.94
output_speed_tps: 110.294963553421
context_window: 1000000
status: past
size_class: Unknown
params_b: null
is_reasoning: true
radar:
  knowledge: { s: 73.3, z: 1.29, r: 69.3, estimated: false }  # 전문 지식
  reasoning: { s: 75.4, z: 2.0, r: 80.0, estimated: false }  # 추론
  coding: { s: 86.1, z: 1.52, r: 72.8, estimated: false }  # 코딩
  agentic: { s: 88.1, z: 1.39, r: 70.8, estimated: false }  # 에이전트
  trust: { s: null, z: null, r: null, estimated: false }  # 신뢰성
  multimodal: { s: 95.0, z: 1.17, r: 67.5, estimated: false }  # 멀티모달
  long_context: { s: 95.1, z: 1.15, r: 67.2, estimated: false }  # 긴문맥
  instruction: { s: null, z: null, r: null, estimated: false }  # 지시 따르기
sources:
  - type: leaderboard
    title: Artificial Analysis — Claude Opus 5.5 (medium)
    url: https://artificialanalysis.ai/leaderboards/models
updated: 2026-12-22
timestamp: 2026-12-22T00:00:00Z
---

# Claude Opus 5.5 (medium)

Anthropic · Proprietary · Unknown · 컨텍스트 1M · 종합지능 **44.7075793419515** · ⚠️ past(구세대)

## 강점 / 약점 (평균 대비)
- **강점**: 추론, 코딩
- **약점**: 멀티모달, 긴문맥

## 실용 지표
`입력 $4.0 · 출력 $20.0 · 혼합 $2.94/1M · 110.294963553421 t/s · TTFT 13.4944061950241s · 1M ctx` · 가성비 15.2

## 레이더 8축 (평균=50 기준선)

| 축 | 점수(r) | 평균대비(z) | 상태 | 구성 벤치마크(원점수) |
|---|---|---|---|---|
| 전문 지식 | 69.3 | +1.29 | 실측 | [[humanitys-last-exam]] 54.7266%×0.3 |
| 추론 | 80.0 | +2.0 | 실측 | [[critpt]] 27.7143%×1.0, [[humanitys-last-exam]] 54.7266%×1.0 |
| 코딩 | 72.8 | +1.52 | 실측 | [[scicode]] 59.2593%×1.0 |
| 에이전트 | 70.8 | +1.39 | 실측 | [[gdpval]] 1596.67 Elo×1.0 |
| 신뢰성 | — | — | 측정 안 됨 | — |
| 멀티모달 | 67.5 | +1.17 | 실측 | [[mmmu-pro]] 85.7225%×1.0 |
| 긴문맥 | 67.2 | +1.15 | 실측 | [[aa-lcr]] 84.3333%×1.0 |
| 지시 따르기 | — | — | 측정 안 됨 | — |

> 구형 8축에서 r=50은 해당 축 실측 모델의 평균입니다. 측정값이 없는 축은 비웁니다.

## 출처
출처: [artificialanalysis.ai](https://artificialanalysis.ai/leaderboards/models)
