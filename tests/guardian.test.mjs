import test from 'node:test';import assert from 'node:assert/strict';
import {trendArrows,ridePhase,validateBrief} from '../dist/guardian.js';
import {recoveryMetrics} from '../dist/metrics.js';
const series=a=>a.map((close,i)=>({date:String(i),close}));
test('arrows separate missing, flat and rising observations',()=>{assert.deepEqual(trendArrows(series([100,101])),['?','?','?','?']);assert.deepEqual(trendArrows(series(Array(20).fill(100))),['→','→','→','→']);assert.deepEqual(trendArrows(series(Array.from({length:20},(_,i)=>100+i))),['↑','↑','↑','↑']);});
test('rebound can remain below prior peak',()=>{const h=series([100,90,85,88,91,94]);assert.equal(ridePhase(h,recoveryMetrics(h)),'Rebound below peak');const recovered=series([100,95,100]);assert.equal(ridePhase(recovered,recoveryMetrics(recovered)),'Reclaimed peak');});
const brief={version:1,kind:'imported',asOf:'2026-11-10T16:30:00-06:00',observedThrough:'2026-11-10',summary:'Example',sources:[{label:'Source',url:'https://www.sec.gov/'}],rows:[{symbol:'ABC',arrows:['?','?','?','?'],phase:'Unknown',cause:'Unverified',outlook:'Insufficient evidence',action:'Wait',crosscurrents:[],recovery:null}]};
test('brief round trip and missing recovery do not manufacture statistics',()=>{const r=validateBrief(brief);assert.deepEqual(r,brief);assert.equal(r.rows[0].recovery,null);});
test('untrusted briefs reject executable URLs, duplicate symbols and false zero-sample statistics',()=>{assert.throws(()=>validateBrief({...brief,sources:[{label:'x',url:'javascript:alert(1)'}]}));assert.throws(()=>validateBrief({...brief,rows:[...brief.rows,...brief.rows]}));assert.throws(()=>validateBrief({...brief,rows:[{...brief.rows[0],recovery:{median:3,p90:5,n:0,unresolved:1,age:20,lookback:'3y'}}]}));});
