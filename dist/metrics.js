export function recoveryMetrics(prices,threshold=.03){
if(!Array.isArray(prices)||prices.some(p=>!Number.isFinite(p.close)||p.close<=0))throw new Error('Prices must be finite and positive');
const completed=[];let peak=0,low=0,qualified=false,maxDrawdown=0,underwater=0;
for(let i=1;i<prices.length;i++){
 if(prices[i].close>=prices[peak].close){
  if(qualified)completed.push({peak,recovery:i,trough:low,duration:i-peak,drawdown:1-prices[low].close/prices[peak].close});
  peak=i;low=i;qualified=false;
 }else{
  underwater++;if(prices[i].close<prices[low].close)low=i;
  const drawdown=1-prices[i].close/prices[peak].close;maxDrawdown=Math.max(maxDrawdown,drawdown);
  if(drawdown+1e-12>=threshold)qualified=true;
 }
}
const durations=completed.map(e=>e.duration).sort((a,b)=>a-b),n=durations.length;
const median=n?(n%2?durations[(n-1)/2]:(durations[n/2-1]+durations[n/2])/2):null;
const open=prices.length&&peak<prices.length-1?{peak,trough:low,duration:prices.length-1-peak,drawdown:1-prices.at(-1).close/prices[peak].close,maxDrawdown:1-prices[low].close/prices[peak].close,qualified}:null;
return {median,average:n?durations.reduce((a,b)=>a+b,0)/n:null,p90:n?durations[Math.ceil(.9*n)-1]:null,maxDrawdown,underwater:prices.length>1?underwater/(prices.length-1):0,completed,open,limited:n<10};
}
export function recoveryProfile(m){if(!m.completed.length)return 'No completed 3% recovery episodes in this window. A typical recovery time cannot be estimated.';let text=m.median<=20?'Completed drawdowns typically recovered within a trading month.':m.median<=63?'Completed drawdowns typically needed one to three trading months to recover.':'Completed drawdowns typically took more than three trading months to recover.';if(m.p90>m.median*2)text+=' Longer setbacks were notably less consistent with the median.';if(m.open?.qualified)text+=` An unfinished episode is ${m.open.duration} sessions old and is excluded from MTR.`;if(m.limited)text+=' Fewer than ten completions: limited evidence.';return text}
export function sortRows(rows,sort,direction){return [...rows].sort((a,b)=>{if(sort==='manual')return 0;let av=sort==='mtr'?a.metrics.median:a.change,bv=sort==='mtr'?b.metrics.median:b.change;if(av==null)return bv==null?0:1;if(bv==null)return-1;return direction*(av-bv)||a.symbol.localeCompare(b.symbol)})}
