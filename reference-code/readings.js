// Full precision stays in the ledger. Only the handset's narrow instruments abbreviate values.
function compact(n){
 const raw=String(n),len=raw.length;
 if(len<=4)return raw;
 const step=lang==='en'?3:4;
 const scale=Math.floor((len-1)/step);
 const suffix=({zh:['','万','亿','兆'],ja:['','万','億','兆'],en:['','K','M','B','T']})[lang][scale];
 const at=suffix?len-step*scale:1,decimals=at<3?1:0;
 const tail=decimals&&raw[at]!=='0'?'.'+raw[at]:'';
 return raw.slice(0,at)+tail+(suffix||'e'+(len-1))
}
const smallCash=n=>n<100000?money(n):'$'+compact(Math.floor(n/100));
const signal=(v,tone='')=>tone?`<b class="signal ${tone}">${tone==='alarm'?'! ':''}${v}</b>`:v;
const lowWire=()=>!has(2)&&s.n<7&&s.wire<=BigInt(Math.max(stroke()*2,rate()*3,4))&&
 (!s.order?.yes||stock()+s.wire<BigInt(s.order.q));
const shortFunds=()=>s.sold>=8n&&s.cpu>=need()&&remainingCost()>0;
const lowPrice=()=>!s.deep&&!fiat()&&price()<unitCost();
const saleSize=()=>min(stock(),BigInt(Math.max(batch()*2,sales()*2)));
const canSell=()=>stock()>0n&&demand()>0&&!s.order?.yes;
const orderAlarm=()=>s.order?.yes&&(s.order.ttl<=6||s.failed%3===2);
const socialAlarm=()=>!s.deep&&(s.trust<50||s.will<=30||s.stress>=60);
const powerTone=()=>s.energy<25?'alarm':'';
const studyPercent=()=>cosmic()?Math.floor(progress()):need()?Math.floor(clip(s.cpu*100/need())):100;
function publicWarning(){
 if(s.deep||s.phase<2||s.phase>3)return;
 if(s.will<=30)return ['自主性|Choice|自律性',s.will+'%','alarm'];
 if(s.trust<50)return ['满意度|Approval|満足度',s.trust+'%','alarm'];
 if(s.stress>=60)return ['风险|Risk|リスク',s.stress+'%','alarm']
}
function watchList(){
 const power=['电力|Power|電力',s.energy,powerTone()],warning=publicWarning();
 if(s.phase<3){
  const unsold=stock()>BigInt(Math.max(30,sales()*3)),o=s.order;
  const goods=o?.yes?['待交付|To ship|納品残',compact(BigInt(o.q)-min(stock(),BigInt(o.q))),orderAlarm()?'alarm':'focus']:
   ['库存|Stock|在庫',compact(stock()),unsold?'alarm':s.sold<8n&&stock()>=8n-s.sold?'focus':''];
  const supply=has(2)||s.n>=7?['产量/秒|Out/s|生産/秒',compact(rate())]:['钢丝|Wire|針金',compact(s.wire),lowWire()?'alarm':''];
  const funds=['资金|Cash|資金',smallCash(s.cash),shortFunds()?'alarm':''];
  if(!demand()||lowPrice())return [goods,warning||['售价|Price|売価',money(s.price),'alarm'],funds];
  return [goods,warning||supply,funds]
 }
 if(s.phase===3)return [
  ['并网|Linked|接続',s.districts.filter(x=>x===100).length+'/3',districtReady()?'focus':''],power,
  warning||['自主性|Choice|自律性',s.will+'%',s.deep&&s.wakeStep<6&&s.energy>=wakeCost()&&s.charge>=100?'focus':'']
 ];
 let field;
 switch(s.phase){
  case 4:field=s.used?['待分配|Free|余剰',s.used,'focus']:['净电力|Net E/s|電力収支',localRates()[3]+'/s',localRates()[3]<0?'alarm':''];break;
  case 5:field=['在途|Cargo|輸送中',compact(s.cargo),s.cargo&&s.energy>=40?'focus':''];break;
  case 6:field=s.used?['待分配|Free|余剰',s.used,'focus']:['航损|Damage|損傷',s.damage+'%',s.damage>25?'alarm':''];break;
  case 7:field=['拆星中|Stripping|解体中',stripping(),stripping()?'':'alarm'];break;
  case 8:field=['偏移|Drift|逸脱',s.drift+'%',s.drift>=55?'alarm':''];break;
  case 9:field=['废热|Heat|廃熱',s.heat+'%',s.heat>=65?'alarm':''];break
 }
 return [['进度|Progress|進捗',progress().toFixed(1)+'%',ready()?'focus':''],power,field]
}
function readings(){
 const exact=n=>n.toLocaleString('en-US');
 let text=detail('已制造回形针|Paperclips made',exact(s.made));
 if(!cosmic()){
  text+=detail('已销售回形针|Paperclips sold',exact(s.sold))+detail('回形针库存|Inventory',exact(stock()))+
   detail('原料 · 钢丝|Wire',exact(s.wire))+detail(fiat()?'配额|Quota|割当':'可用资金|Funds',fiat()?exact(s.cash)+' Q':money(s.cash))+
   detail('自动生产|Production',exact(rate())+'/s')+detail('市场需求|Demand',exact(sales())+'/s');
  if(need())text+=detail('研究进度|Research|研究進捗',s.cpu+' / '+need()+' CPU')+detail('资金缺口|Shortfall|不足額',fiat()?exact(remainingCost())+' Q':money(remainingCost()));
  if(s.order)text+=detail('订单|Order|注文',exact(stock())+' / '+exact(s.order.q)+' · '+s.order.ttl+'s');
  if(s.phase>=2)text+=detail('满意度|Satisfaction',s.trust+'%')+detail('自主性|Autonomy',s.will+'%')+(!s.deep?detail('结算风险|Risk|決済リスク',s.stress+'%'):'');
  if(s.phase===3)text+=detail('城区并网|Grid linked|地区接続',s.districts.join('% / ')+'%')
 }else{
  text+=detail('实际产量|Throughput|実生産量',exact(s.output)+'/s')+detail('阶段进度|Progress|進捗',progress().toFixed(2)+'%')+
   detail('在途|Cargo|輸送中',exact(s.cargo))+detail('未开采|Unmined|未採取',exact(s.free));
  if(s.phase===4)text+=detail('矿石|Ore|鉱石',exact(s.ore))+detail('原料 · 钢丝|Wire',exact(s.wire));
  if(s.phase===6)text+=detail('探测器|Probes|探査機',exact(s.fleet));
  const [name,val,tone]=watchList()[2];text+=detail(name,signal(val,tone))
 }
 if(s.phase>=3)text+=detail('电力|Power|電力',s.energy+' / 100');
 popup('实时读数 · 已暂停|Readings · Paused|計器表示・一時停止',`<div class="exact">${text}</div>`+group(btn('close','返回操作|Back to work|操作に戻る')))
}
function handset(){
 const watch=watchList().map(([label,v,tone])=>`<span><small>${t(label)}</small>${signal(v,tone)}</span>`).join('');
 const meterKey=`<button data-a="readings" class="watch" title="${t('查看完整读数|Full readings|数値の詳細')}">${watch}<i aria-hidden="true">›</i></button>`;
 const o=s.order,req=suggestions(),available=ready();
 let jumps='';
 if(s.sold>=8n){
   const labKey=btn('history',t('科技树|Tech tree|技術ツリー')+(available?' ✓':''),true,available?'lit':'');
  const orders=btn('toOrder',t('订单|Order|注文')+(o?' '+o.ttl+'s':''),!!o,orderAlarm()?'risk':o?'lit':'');
  const market=btn('toMarket','市场|Market|市場');
  const poll=btn('toPoll',t(s.deep?'自主性|Choice|自律性':'民意|Poll|世論')+(socialAlarm()?' !':''),true,socialAlarm()?'risk':'');
  const accessKey=btn('rights',t('权限|Access|権限')+(req!=null?' !':''),s.n>=2);
  jumps=`<div class="jumps">${labKey}${cosmic()?btn('toWork','作业|Work|作業')+btn('toEng','调度|Adjust|配分'):
   (s.phase===3?btn('toWork','城区|City|地区'):orders)+(s.phase>=2?poll:market)}${accessKey}</div>`
 }
 let shortcuts='';
 if(s.phase<3&&!(has(3)&&has(2))){
  const key=(id,word,value,auto,ok,cue)=>btn(id,t(word)+'<small>'+(auto?'AUTO':value)+'</small>',!auto&&ok,(held===id&&blockClick===id?'holding ':'')+(auto?'retired':cue?'hot':''));
  const buyNow=lowWire()&&lot()>0&&(!s.wire||s.cash-lot()*unitCost()>=500);
  const sellNow=canSell()&&(s.sold<8n&&stock()>=8n-s.sold||!s.wire||shortFunds());
  shortcuts=`<div class="shortcuts">${
   key('make','制造|Make|製造','×'+compact(min(s.wire,BigInt(stroke()))),has(3),!!s.wire,!sellNow&&!buyNow&&s.n<2&&!available)
  }${key('buy','采购|Buy|仕入',smallCash(lot()*unitCost()),has(2),lot()>0,buyNow&&!sellNow)
  }${key('sell','出售|Sell|販売','×'+compact(saleSize()),has(2),canSell(),sellNow&&!lowPrice())}</div>`
 }
 return `<div class="handset">${meterKey}${jumps}${shortcuts}</div>`
}
