---
type: Model
title: GPT-6.1 Terra (xhigh)
creator: OpenAI
license: Proprietary
intelligence_index: 41.0686596540158
price_blended_usd_1m: 0.735
output_speed_tps: 60.6032047638356
context_window: 1000000
status: current
size_class: Unknown
params_b: null
is_reasoning: true
radar:
  knowledge: { s: 58.3, z: 0.56, r: 58.4, estimated: false }  # 전문 지식
  reasoning: { s: 66.3, z: 1.55, r: 73.2, estimated: false }  # 추론
  coding: { s: 76.4, z: 1.19, r: 67.9, estimated: false }  # 코딩
  agentic: { s: 80.2, z: 1.12, r: 66.7, estimated: false }  # 에이전트
  trust: { s: null, z: null, r: null, estimated: false }  # 신뢰성
  multimodal: { s: 92.4, z: 1.04, r: 65.6, estimated: false }  # 멀티모달
  long_context: { s: 92.1, z: 1.05, r: 65.8, estimated: false }  # 긴문맥
  instruction: { s: null, z: null, r: null, estimated: false }  # 지시 따르기
sources:
  - type: leaderboard
    title: Artificial Analysis — GPT-6.1 Terra (xhigh)
    url: https://artificialanalysis.ai/leaderboards/models
updated: 2026-12-23
timestamp: 2026-12-23T00:00:00Z
---

# GPT-6.1 Terra (xhigh)

OpenAI · Proprietary · Unknown · 컨텍스트 1M · 종합지능 **41.0686596540158**

## 강점 / 약점 (평균 대비)
- **강점**: 추론, 코딩
- **약점**: 멀티모달, 전문 지식

## 실용 지표
`입력 $1.0 · 출력 $5.0 · 혼합 $0.735/1M · 60.6032047638356 t/s · TTFT 39.5068633147382s · 1M ctx` · 가성비 55.9

## 레이더 8축 (평균=50 기준선)

| 축 | 점수(r) | 평균대비(z) | 상태 | 구성 벤치마크(원점수) |
|---|---|---|---|---|
| 전문 지식 | 58.4 | +0.56 | 실측 | [[humanitys-last-exam]] 43.7442%×0.3 |
| 추론 | 73.2 | +1.55 | 실측 | [[critpt]] 26.5714%×1.0, [[humanitys-last-exam]] 43.7442%×1.0 |
| 코딩 | 67.9 | +1.19 | 실측 | [[scicode]] 53.3565%×1.0 |
| 에이전트 | 66.7 | +1.12 | 실측 | [[gdpval]] 1417.63 Elo×1.0 |
| 신뢰성 | — | — | 측정 안 됨 | — |
| 멀티모달 | 65.6 | +1.04 | 실측 | [[mmmu-pro]] 83.815%×1.0 |
| 긴문맥 | 65.8 | +1.05 | 실측 | [[aa-lcr]] 81.6667%×1.0 |
| 지시 따르기 | — | — | 측정 안 됨 | — |

> 구형 8축에서 r=50은 해당 축 실측 모델의 평균입니다. 측정값이 없는 축은 비웁니다.

## 출처
출처: [artificialanalysis.ai](https://artificialanalysis.ai/leaderboards/models)
