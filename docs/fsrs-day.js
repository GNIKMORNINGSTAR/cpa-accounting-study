/* Local day-granularity implementation of the published FSRS-6 memory model.
 * Formula and default weights: https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm#fsrs-6
 * No dependencies, browser network calls, telemetry, random fuzz or timers.
 * The day-only interval policy is intentionally conservative, not a clone of Anki's intraday steps.
 */
(function(root){
 'use strict';
 const VERSION='fsrs6-day-v1',RETENTION=.9,MAX_INTERVAL=365,MIN_STABILITY=.001,MAX_STABILITY=36500;
 const w=Object.freeze([.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,.1542]);
 const RATING=Object.freeze({1:1,3:2,7:3,15:4}); // historical UI codes, not interval lengths
 const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
 const round=x=>Math.round(x*1e8)/1e8;
 const factor=Math.pow(RETENTION,-1/w[20])-1;
 const validDay=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+'T00:00:00Z'))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
 function addDay(d,n){if(!validDay(d)||!Number.isInteger(n))throw Error('invalid review date');return new Date(Date.parse(d+'T00:00:00Z')+n*86400000).toISOString().slice(0,10)}
 function elapsed(a,b){return Math.max(0,Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/86400000))}
 function retrievability(t,s){return round(Math.pow(1+factor*Math.max(0,t)/s,-w[20]))}
 function initialDifficulty(g){return round(w[4]-Math.exp(w[5]*(g-1))+1)}
 function memoryStep(previous,g,day){
  if(!Number.isInteger(g)||g<1||g>4||!validDay(day))return null;
  if(!previous)return {difficulty:clamp(initialDifficulty(g),1,10),stability:w[g-1],lastDay:day,reviews:1};
  if(!validDay(previous.lastDay)||!Number.isFinite(previous.difficulty)||previous.difficulty<1||previous.difficulty>10||!Number.isFinite(previous.stability)||previous.stability<MIN_STABILITY)throw Error('invalid FSRS memory');
  const t=elapsed(previous.lastDay,day),d=previous.difficulty,s=previous.stability,r=retrievability(t,s);
  let stability;
  if(t===0){
   const growth=Math.exp(w[17]*(g-3+w[18]))*Math.pow(s,-w[19]);
   stability=s*(g>=2?Math.max(1,growth):growth);
  }else if(g===1){
   const failed=w[11]*Math.pow(d,-w[12])*(Math.pow(s+1,w[13])-1)*Math.exp(w[14]*(1-r));
   stability=Math.min(s/Math.exp(w[17]*w[18]),failed);
  }else{
   const growth=1+Math.exp(w[8])*(11-d)*Math.pow(s,-w[9])*Math.expm1(w[10]*(1-r))*(g===2?w[15]:1)*(g===4?w[16]:1);
   stability=s*growth;
  }
  const damped=d+round(-w[6]*(g-3)*(10-d)/9);
  const difficulty=clamp(round(w[7]*initialDifficulty(4)+(1-w[7])*damped),1,10);
  return {difficulty,stability:round(clamp(stability,MIN_STABILITY,MAX_STABILITY)),lastDay:day<previous.lastDay?previous.lastDay:day,reviews:(previous.reviews||0)+1};
 }
 function preview(previous,day){
  if(!validDay(day))throw Error('invalid FSRS review day');
  let priorInterval=1;const choices={};
  for(const code of [1,3,7,15]){
   const next=memoryStep(previous,RATING[code],day);
   const interval=clamp(Math.max(priorInterval,Math.round(next.stability)),1,MAX_INTERVAL);
   priorInterval=interval;
   choices[code]={memory:next,interval,due:addDay(day<next.lastDay?next.lastDay:day,interval)};
  }
  return choices;
 }
 function review(previous,code,day){
  if(!Object.prototype.hasOwnProperty.call(RATING,code)||typeof code!=='number')return null;
  return preview(previous,day)[code];
 }
 root.CPAFSRS=Object.freeze({VERSION,RETENTION,MAX_INTERVAL,RATING,weights:w,validDay,elapsed,addDay,retrievability,memoryStep,preview,review});
})(typeof globalThis==='object'?globalThis:window);
