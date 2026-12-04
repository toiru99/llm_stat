import {test} from 'node:test';
import assert from 'node:assert/strict';
import {attachModelSizes, readSizeTable, SIZE_SOURCE} from '../scripts/model_sizes.mjs';
import {chromium} from 'playwright';
import {checkContract} from '../scripts/check_contract.mjs';

const row=(name='Model (Max)', creator='A')=>({Creator:creator,Model:name,License:'Open',aa:{fullName:name}});
const entry=(name,size,creator='A')=>({name,size,creator});

test('공개 표의 전체와 활성 단위 변환, 미공개와 다른 제작사·변형 보존',()=>{
  const rows=[row(),row('Model (High)'),row('Model (Max)','B'),row('No active'),row('Tiny'),row('No entry 7B')];
  attachModelSizes(rows,[entry('Model (max)','2.8T\n104B active at inference time'),entry('No active','27B'),entry('Tiny','500M')]);
  assert.deepEqual(rows.map(r=>r.totalParameters),[2800,undefined,undefined,27,.5,undefined]);
  assert.deepEqual(rows.map(r=>r.aa.activeParameters),[104,undefined,undefined,null,null,undefined]);
});
test('상충하는 모델명·유효하지 않은 측정값을 임의로 채우지 않는다',()=>{
  const rows=[row('X'),row('Y'),row('Z')];
  attachModelSizes(rows,[entry('X','30B'),entry('X','32B'),entry('X','30B'),entry('Y','unknown'),entry('Z','1B\n12B active at inference time')]);
  assert.deepEqual(rows.map(r=>r.totalParameters),[undefined,undefined,1]);
  assert.equal(rows[2].aa.activeParameters,null);
});
test('공개 가중치 표가 추천 모델만 렌더링된 상태로 저장되지 않는다',()=>{
  const rows=Array.from({length:100},(_,i)=>({...row(),paramClass:null,totalParameters:i<12?7:null}));
  assert.ok(checkContract(rows).some(s=>s.includes('표 로딩 미완료')));
});

test('크기 구간이 없는 원본도 초기 12개 행을 지나 공개 모델 표가 채워질 때까지 기다린다', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(3000);
    const rows = Array.from({length: 30}, (_, i) => row('Model ' + i));
    const html = rows.map(r => '<tr><td>A</td><td>' + r.Model + '</td><td>7B</td></tr>');
    await page.route(SIZE_SOURCE, route => route.fulfill({contentType:'text/html', body:
      '<table><thead><tr><th>Model Creator</th><th>Model Name</th><th>Parameters</th></tr></thead><tbody>' +
      html.slice(0,12).join('') + '</tbody></table><script>setTimeout(() => document.querySelector("tbody").insertAdjacentHTML("beforeend", ' +
      JSON.stringify(html.slice(12).join('')) + '), 100)</script>'}));
    const measurements = await readSizeTable(page, rows);
    assert.equal(measurements.length, rows.length);
  } finally {
    await browser.close();
  }
});
