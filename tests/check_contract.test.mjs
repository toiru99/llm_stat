import {test} from 'node:test';import assert from 'node:assert/strict';import {checkContract} from '../scripts/check_contract.mjs';
const keys=['aa-briefcase','automationbench-aa','gdp-pdf','frontiercode-2-0','terminalbench-4-1','terminal-bench-science','frontierphysics','omniscience-accuracy','omniscience-non-hallucination','hle-diamond'];
const rows=n=>Array.from({length:n},()=>({totalParameters:7,'Artificial Analysis Intelligence Index':1,aa:{activeParameters:2,costPerTask:1,timePerTask:1,scores:Object.fromEntries(keys.map(k=>[k,0]))}}));
test('v5 핵심 평가 키 전량 소실 또는 절반 초과 급감은 차단',()=>{assert.deepEqual(checkContract(rows(30)),[]);assert.ok(checkContract(rows(0)).length);assert.ok(checkContract(rows(20),rows(50)).length);assert.deepEqual(checkContract(rows(30),rows(50)),[]);});

test("지수·비용·시간도 급감 차단",()=>{const old=rows(50),next=rows(50);next.forEach((r,i)=>{if(i>10)r.aa.costPerTask=null;});assert.ok(checkContract(next,old).some(s=>s.includes("cost")));});

test('현재 지수는 Terminal-Bench 4.0 점수로 4.1 결측을 채우지 않는다', () => {
  const oldScores = rows(30);
  for (const row of oldScores) {
    delete row.aa.scores['terminalbench-4-1'];
    row.aa.scores['terminalbench-4-0'] = 0.5;
  }
  assert.ok(checkContract(oldScores).some(error => error.includes('terminalbench-4-1')));
});

test('구형 CritPt 점수로 FrontierPhysics 누락을 통과시킬 수 없다', () => {
  const oldScores = rows(30);
  for (const row of oldScores) {
    delete row.aa.scores.frontierphysics;
    row.aa.scores['critpt-v2-hard'] = 0.5;
  }
  assert.ok(checkContract(oldScores).some(error => error.includes('frontierphysics')));
});
