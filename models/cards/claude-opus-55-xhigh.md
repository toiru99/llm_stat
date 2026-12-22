---
type: Model
title: Claude Opus 5.5 (xhigh)
creator: Anthropic
license: Proprietary
intelligence_index: 53.5729037882185
price_blended_usd_1m: 2.94
output_speed_tps: 111.485087696202
context_window: 1000000
status: past
size_class: Unknown
params_b: null
is_reasoning: true
radar:
  knowledge: { s: 77.1, z: 1.47, r: 72.1, estimated: false }  # 전문 지식
  reasoning: { s: 82.9, z: 2.37, r: 85.6, estimated: false }  # 추론
  coding: { s: 95.6, z: 1.84, r: 77.6, estimated: false }  # 코딩
  agentic: { s: 99.2, z: 1.77, r: 76.6, estimated: false }  # 에이전트
  trust: { s: null, z: null, r: null, estimated: false }  # 신뢰성
  multimodal: { s: 96.1, z: 1.23, r: 68.4, estimated: false }  # 멀티모달
  long_context: { s: 95.5, z: 1.16, r: 67.4, estimated: false }  # 긴문맥
  instruction: { s: null, z: null, r: null, estimated: false }  # 지시 따르기
sources:
  - type: leaderboard
    title: Artificial Analysis — Claude Opus 5.5 (xhigh)
    url: https://artificialanalysis.ai/leaderboards/models
updated: 2026-12-22
timestamp: 2026-12-22T00:00:00Z
---

# Claude Opus 5.5 (xhigh)

Anthropic · Proprietary · Unknown · 컨텍스트 1M · 종합지능 **53.5729037882185** · ⚠️ past(구세대)

## 강점 / 약점 (평균 대비)
- **강점**: 추론, 코딩
- **약점**: 멀티모달, 긴문맥

## 실용 지표
`입력 $4.0 · 출력 $20.0 · 혼합 $2.94/1M · 111.485087696202 t/s · TTFT 67.1992969099178s · 1M ctx` · 가성비 18.2

## 레이더 8축 (평균=50 기준선)

| 축 | 점수(r) | 평균대비(z) | 상태 | 구성 벤치마크(원점수) |
|---|---|---|---|---|
| 전문 지식 | 72.1 | +1.47 | 실측 | [[humanitys-last-exam]] 57.507%×0.3 |
| 추론 | 85.6 | +2.37 | 실측 | [[critpt]] 31.7143%×1.0, [[humanitys-last-exam]] 57.507%×1.0 |
| 코딩 | 77.6 | +1.84 | 실측 | [[scicode]] 65.0463%×1.0 |
| 에이전트 | 76.6 | +1.77 | 실측 | [[gdpval]] 1847.73 Elo×1.0 |
| 신뢰성 | — | — | 측정 안 됨 | — |
| 멀티모달 | 68.4 | +1.23 | 실측 | [[mmmu-pro]] 86.5896%×1.0 |
| 긴문맥 | 67.4 | +1.16 | 실측 | [[aa-lcr]] 84.6667%×1.0 |
| 지시 따르기 | — | — | 측정 안 됨 | — |

> 구형 8축에서 r=50은 해당 축 실측 모델의 평균입니다. 측정값이 없는 축은 비웁니다.

## 출처
출처: [artificialanalysis.ai](https://artificialanalysis.ai/leaderboards/models)
