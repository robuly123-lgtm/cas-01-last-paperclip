// Only the terminal fluctuates. Quotes and sales never read this signal
// or share its random sequence.
let tickerSeed=Date.now()>>>0,jitterTimer=0;
function marketRandom(n){
 tickerSeed=(Math.imul(1664525,tickerSeed)+1013904223)>>>0;
 return Math.floor(tickerSeed/4294967296*n)
}
const shownDemand=d=>d>0?Math.max(1,d+mktNoise):0;
const tickerText=n=>n>0?'▲ +'+n+'%':n<0?'▼ '+n+'%':'';
const tickerClass=n=>'ticker '+(n<0?'down':n>0?'up':'');
function demandRow(d){
 if(!d||options.motion||options.steady)mktNoise=0;
 const shown=shownDemand(d),delta=shown-d;
 return `<div class="row" id="demandRow"><span>${t('市场需求|Demand')}<small id="mktTick" class="${tickerClass(delta)}">${tickerText(delta)}</small></span>
  <span><span id="demandMeter">${meter(shown)}</span><b id="demandNum">${signal(shown+'%',d?'':'alarm')}</b>${s.n>=2?`<small class="through"> ${fmt(sales())} /s</small>`:''}</span></div>`
}
function tickMarket(){
 jitterTimer=0;
 if(!tickerOn())return;
 const d=demand(),prev=shownDemand(d);
 let v=Math.round(mktNoise*.3)+(marketRandom(2)?1:-1)*(1+marketRandom(5));
 v=Math.max(1-d,Math.min(6,Math.max(-6,v)));
 if(v===prev-d)v=v===6?5:v+1;
 mktNoise=v;
 const num=$('demandNum'),row=$('demandRow'),tick=$('mktTick');
 num.textContent=shownDemand(d)+'%';
 tick.className=tickerClass(v);tick.textContent=tickerText(v);
 $('demandMeter').innerHTML=meter(shownDemand(d));
 row.classList.remove('jump');void row.offsetWidth;row.classList.add('jump');
 syncTicker()
}
function tickerOn(){
 return !boot&&!s.end&&!s.story&&!cosmic()&&!document.hidden&&!modal.open&&
  !options.motion&&!options.steady&&!!$('demandNum')&&demand()>0
}
function syncTicker(){
 if(!tickerOn()){clearTimeout(jitterTimer);jitterTimer=0;return}
 if(!jitterTimer)jitterTimer=setTimeout(tickMarket,650+marketRandom(750))
}
