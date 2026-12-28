// Pure display calculations. Trailing observations are never forecasts.
export function trendArrows(history){return [3,5,10,20].map(n=>{
 if(history.length<n)return '?';const y=history.slice(-n).map(p=>Math.log(p.close));
 if(y.some(v=>!Number.isFinite(v)))return '?';const mean=y.reduce((a,b)=>a+b,0)/n;
 let a=0,b=0;for(let i=0;i<n;i++){const x=i-(n-1)/2;a+=x*(y[i]-mean);b+=x*x;}
 const change=Math.expm1(a/b*(n-1))*100;return change>.5?'↑':change<-.5?'↓':'→';
});}
export function ridePhase(h,m){if(h.length<2)return 'Insufficient history';
 if(!m.open)return m.completed.at(-1)?.recovery===h.length-1?'Reclaimed peak':'At sample high';
 const a=trendArrows(h);if(m.open.qualified)return a[1]==='↑'?'Rebound below peak':a[1]==='↓'?'Unresolved decline':'Sideways below peak';
 return 'Shallow pullback';}
export function sector(symbol){
 if(['FORM','ONTO','TER','LRCX','AMAT'].includes(symbol))return 'Chip equipment & test';
 if(['CRDO','POET','COHR','CLS','LITE','AAOI','ALAB'].includes(symbol))return 'AI connectivity';
 if(['TSM','ON','LSCC','MU','NVDA','AMD','SOXX','SKHY'].includes(symbol))return 'Semiconductors';
 if(['CAPR','MRNA','INDP','IBB','IBBQ','NTLA','OCGN','ENTX','VIR','ZURA','LTGO','AXSM'].includes(symbol))return 'Biotech & healthcare';
 if(['QBTS','QUBT','QNT','IONQ','RGTI','WQTM'].includes(symbol))return 'Quantum';if(symbol==='AVAV')return 'Defense';if(symbol==='OUST')return 'Sensing & robotics';return 'Broad / other';
}
export function learningFor(symbol){const s=sector(symbol);
 const specific={
 'Chip equipment & test':['Customer capital spending → equipment orders','More complex chips → more testing and inspection','Export rules and financing costs → delivery uncertainty'],
 'AI connectivity':['Data-center deployment → connectivity demand','Customer concentration → uneven order timing','Cash conversion and valuation → willingness to pay'],
 'Semiconductors':['Compute demand and inventories → chip orders','Capacity and pricing → margins','Rates and export policy → valuation and access'],
 'Biotech & healthcare':['Clinical and regulatory events → abrupt repricing','Cash runway → financing needs','Commercial uptake → durable revenue'],
 'Quantum':['Commercial bookings → future revenue potential','Cash runway and dilution → funding sensitivity','Technical milestones → changing expectations'],
 'Defense':['Funded awards → delivery backlog','Execution and capacity → margins','Budget timing → order uncertainty'],
 'Sensing & robotics':['Customer deployments → sensor revenue','Unit economics → path to profitability','Funding and adoption pace → volatility']};
 return specific[s]||['Earnings and cash flow → business support','Rates and valuation → willingness to pay','Sector participation → strength of the move'];
}
export function validateBrief(v){
 const fail=()=>{throw Error('Use the daily-brief template with a timestamp, sources and valid ticker entries.');};
 if(!v||v.version!==1||!['demo','imported'].includes(v.kind)||typeof v.asOf!=='string'||!Number.isFinite(Date.parse(v.asOf))||!Array.isArray(v.rows)||v.rows.length>250||!Array.isArray(v.sources)||v.sources.length>30)fail();
 const str=(s,n=1500)=>{if(typeof s!=='string'||s.length>n)fail();return s;};
 const optionalNumber=n=>{if(n!==null&&(!Number.isFinite(n)||n<0))fail();return n;};
 const sources=v.sources.map(s=>{const u=new URL(str(s.url,2048));if(!['https:','http:'].includes(u.protocol)||u.username||u.password)fail();return{label:str(s.label,150),url:u.href};});
 const seen=new Set();const rows=v.rows.map(r=>{if(!r||!/^([A-Z0-9.^-]{1,12})$/.test(r.symbol)||seen.has(r.symbol)||!Array.isArray(r.arrows)||r.arrows.length!==4||r.arrows.some(a=>!['↑','↓','→','?'].includes(a)))fail();seen.add(r.symbol);
 if(!Array.isArray(r.crosscurrents)||r.crosscurrents.length>3)fail();
 const m=r.recovery;if(m){if(!Number.isInteger(m.n)||m.n<0||!Number.isInteger(m.unresolved)||m.unresolved<0)fail();optionalNumber(m.median);optionalNumber(m.p90);optionalNumber(m.age);if(m.n===0&&(m.median!==null||m.p90!==null))fail();str(m.lookback,100);}
 return{symbol:r.symbol,arrows:r.arrows,phase:str(r.phase,100),cause:str(r.cause),outlook:str(r.outlook),action:str(r.action),crosscurrents:r.crosscurrents.map(s=>str(s,500)),recovery:m?{median:m.median,p90:m.p90,n:m.n,unresolved:m.unresolved,age:m.age,lookback:m.lookback}:null};});
 return{version:1,kind:v.kind,asOf:v.asOf,observedThrough:str(v.observedThrough,100),summary:str(v.summary,3000),rows,sources};
}
