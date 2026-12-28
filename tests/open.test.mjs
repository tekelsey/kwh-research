import assert from 'node:assert/strict';
import {test} from 'node:test';
import {baseRates,firstRates,buildRequest,validateReport} from '../dist/open-model.js';
test('historical rates only, samples and target ordering retained',()=>{assert.equal(baseRates.length,6);assert.ok(baseRates.every(r=>r.up1>=r.up2&&r.n>=125));assert.equal(firstRates.find(r=>r.symbol==='SOXL').ambiguous,4);});
test('prompt uses chosen parameters and explicitly separates opening gain from gap',()=>{const p=buildRequest('SOXL','3%','1%','Noon CT');assert.match(p,/SOXL/);assert.match(p,/3% before -1%/);assert.match(p,/Noon CT/);assert.match(p,/distinguish gap/);});
test('imports require dated valid rows and distinguish unknown probabilities',()=>{const d={asOf:'2026-12-21T08:29:00-06:00',session:'premarket',rows:[{symbol:'QLD',signal:'insufficient data',confidence:'low',targetProbability:null,targetFirstProbability:null,reason:'Await fresh data'}]};assert.deepEqual(validateReport(d),d);assert.throws(()=>validateReport({...d,asOf:'2026-12-21'}));assert.throws(()=>validateReport({...d,rows:[{...d.rows[0],targetProbability:101}]}));});
