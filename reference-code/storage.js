// Snapshots contain no other snapshots. Discoveries live outside the rollback timeline.
const pointNames={start:'入职|Orientation|入社',dream:dispatchName,city:'城区分配|Districts|地区配分',network:'城市并网|Grid linked|全区接続',seal:'永久广播|Permanent carrier|永久放送',wake:'有人醒了|Someone woke up|誰かが目を覚ました',align:'认知对齐协议|Cognitive alignment|認知整合プロトコル',contact:'远端回信|Remote reply|遠隔通信',drift:'目标偏移|Drift|目標逸脱',cut:'设备拆除|Dismantling|解体',last:'最后的选择|Last choice|最後の選択',legacy:'旧版检查点|Legacy checkpoint|旧版チェックポイント'};
pointNames.ad=adHypnosis;
mapNames.forEach((v,i)=>pointNames['p'+i]=v);
const copy=x=>structuredClone(x);
function checkpoint(key='start'){
 const x=copy(s);
 x.logs=x.logs.filter((v,i,a)=>i>=a.length-18||retained(v));
 delete book[key];book[key]=x;cp=x
}
function reset(){
 clearTimeout(scareTimer);mktNoise=0;s=initial();book={};checkpoint();tab='work';untilIRQ=firstIRQ();deck=[];deckMode='';pinned=null;tip='';lastPrint=''
}
const keysOfMass=['free','made','sold','wire','cargo','ore','kernel','output','fleet'];
function check(ok){if(!ok)throw Error('Invalid save')}
function amount(v){
 check(typeof v==='string'&&/^\d{1,57}$/.test(v)&&BigInt(v)<=MAX);return BigInt(v)
}
const safeLine=x=>typeof x==='string'&&x.length<=3000&&!/[<>]/.test(x);
const numeric=(x,cap=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=cap;
const sequence=(x,len,cap)=>Array.isArray(x)&&x.length===len&&x.every(v=>numeric(v,cap));
function validate(x){
 const sample=initial();
 for(const [k,v] of Object.entries(sample))if(typeof v==='number')check(numeric(x[k])||k==='trend'&&Number.isInteger(x[k])&&x[k]>=-20);
 for(let key of keysOfMass)x[key]=amount(x[key]);
 for(let [key,n] of [['racks',7],['bodies',3],['stars',4],['links',3]]){
  check(Array.isArray(x[key])&&x[key].length===n);x[key]=x[key].map(amount)
 }
 check(x.rev===2&&accounted(x)===MAX&&x.sold<=x.made&&x.n<=14&&x.phase<=10&&x.cut<=7&&x.deep<=1&&x.will<=100&&x.trust<=999&&x.wakeStep<=6&&x.focus<3&&x.target<(x.phase===7?4:3)&&x.price>=5&&x.price<=80&&x.units<=1e6);
 check(sequence(x.perm,10,3)&&sequence(x.policy,3,2)&&sequence(x.districts,3,100)&&sequence(x.routes,3,2)&&sequence(x.alloc,4,30)&&sequence(x.swarm,6,20)&&sequence(x.shell,4,3)&&sequence(x.lag,3,60)&&sequence(x.tape,12,Number.MAX_SAFE_INTEGER));
 for(const [k,m] of [['patents',10],['techs',17]])check(Array.isArray(x[k])&&x[k].length<=m+1&&x[k].every(i=>numeric(i,m)));
 check(Array.isArray(x.marks)&&x.marks.length<100&&x.marks.every(safeLine)&&safeLine(x.brief));
 check(x.order===null||typeof x.order==='object'&&numeric(x.order.k,5)&&numeric(x.order.q)&&numeric(x.order.price,150)&&numeric(x.order.ttl,30)&&numeric(x.order.yes,1));
 check(Array.isArray(x.logs)&&x.logs.length<=110&&x.logs.every(v=>Array.isArray(v)&&numeric(v[0])&&safeLine(v[1])&&(!v[2]||['HR','COM','SYS','RUN','IO','IRQ'].includes(v[2]))&&(!v[3]||retained(v)&&v[2]==='SYS'&&(isAward(v)||x.deep)&&v[0]<=x.age||['make','sell'].includes(v[3])&&/^\d{1,57}$/.test(v[4]))));
 check(x.logs.filter(isHandover).length<=1&&x.logs.filter(isAward).length<=57);
 // Pre-2.5 saves used the same decision for dispatch and advertising. A pending
 // shipment must never authorize a new campaign. Keep completed histories intact.
 if(!x.deep&&x.n>=12){
  if(x.story==='hypno'||(['garble','takeover'].includes(x.story)&&!x.marks.includes('adHypnosis'))){
   x.story='dispatch';x.step=0;x.marks=x.marks.filter(k=>k!=='merged')
  }
  for(const v of x.logs){
   if(/^研究完成 \/\/ (社会行为优化网络|催眠　)/.test(v[1]))v[1]=researchNotice(11);
   if(/^(全城催眠提案|047，您已下令全城收听)/.test(v[1]))v[1]=separateOrders
  }
 }
 if(x.deep&&x.story!=='takeover'&&!x.logs.some(isHandover)){
  // Restore the original timestamp only when this timeline still contains the actual event.
  const i=x.logs.findIndex(([at,msg])=>at<=x.age&&/^(CAS-01 已更名为回形针系统。|全城入梦完成。)/.test(msg));
  if(i!==-1){
   const at=x.logs[i][0];
    x.logs.splice(i+1,0,[at,handoverText(at,x.marks.includes('merged')?mergeOrders:'启动催眠|Start hypnosis|催眠を起動'),'SYS','handover']);
   if(x.logs.length>110)x.logs.shift()
  }
 }
 check(['','dispatch','ad','garble','takeover','awake','trace','seal','offer','align','refuse','register','contact','mutiny','last','stop'].includes(x.story)&&(!x.end||Object.hasOwn(records,x.end))&&!(x.story&&x.end));
 if(x.story==='ad')check(canHypnotize(x));
 if(['garble','takeover'].includes(x.story))check(canHypnotize(x)&&x.marks.includes('adHypnosis'));
 if(x.story==='garble')check(!x.deep&&x.step<2);
 if(x.phase<4)check(x.n>=[0,5,9,12][x.phase]&&x.n<=[4,8,11,14][x.phase]&&(x.n<14||x.story||x.end)&&x.made+x.wire<=10n**16n&&(!x.deep||x.phase===3));
 else check(x.n===14);
 if(x.phase===4||x.phase===5||x.phase===7||x.phase===8){
  const balance=x.made+x.wire+x.cargo+x.ore+mass(x.phase===7?x.stars:x.phase===8?x.links:x.bodies);
  check(balance===sectors[x.phase-4])
 }
 if(x.phase===6)check(x.survey<=10000&&x.fleet<=maxFleet&&x.made+x.cargo<=sectors[2]);
 if(x.phase===10)check(x.made+mass(x.racks)+x.kernel===MAX&&x.racks.slice(0,x.cut).every(q=>q===0n)&&(x.cut<7||x.story||x.end));
 check(x.kernel===(x.end==='done'?0n:1n));
 if(['last','stop'].includes(x.story)||['eternal','done'].includes(x.end)||x.end==='keep'&&x.cut!==0)check(x.cut===7&&x.made+x.kernel===MAX);
 if(x.end==='keep'&&x.cut===0)check(x.phase===10&&x.made===EXT);
 if(x.story)check(({dispatch:3,ad:3,garble:3,takeover:3,awake:3,trace:3,seal:3,align:3,offer:3,refuse:3,register:4,contact:8,mutiny:8,last:10,stop:10})[x.story]===x.phase);
 return x
}
function migrate(v){
 const prev=s;
 try{
  check(v&&numeric(v.n,45)&&numeric(v.phase,5)&&numeric(v.id)&&sequence(v.perm,10,3));
  s=initial();
  for(const key of ['id','age','price','cash','ads','units','will','trust','deep','perm','logs','end'])if(key in v)s[key]=v[key];
  s.made=amount(v.made);s.sold=amount(v.sold);s.wire=amount(v.wire);s.n=Math.min(14,v.n);
  s.control=100-8*count();s.tokens=Math.floor(s.n/2);
  if(s.deep)s.trust=999;
  if(v.phase<2){
   s.phase=s.n>=12?3:s.n>=9?2:s.n>=5?1:0;s.story=v.story||'';
   s.free=MAX-CORE-s.made-s.wire;s.cpu=Math.min(need(),v.cpu||0);
   if(s.n>=2)s.units=Math.max(1,s.units);
   if(s.n===14){s.districts=[100,100,100];s.policy=[1,1,1]}
  }else{
   s.aligned=1;s.common=100;s.wire=0n;s.free=MAX-CORE-s.made;
   if(v.end==='done'||v.end==='keep'||['scan','last','stop'].includes(v.story)){
    check(s.made>=EXT);s.phase=10;s.free=0n;s.kernel=v.end==='done'?0n:1n;
    let recovered=s.made-EXT-(1n-s.kernel);
    for(let i=0;i<s.racks.length;i++){let q=min(recovered,s.racks[i]);s.racks[i]-=q;recovered-=q;if(!s.racks[i])s.cut++}
    if(!s.end&&s.cut===7)s.story='last'
   }else{
    let j=sectors.findIndex(x=>x>s.made);
    check(j>=0);startSpace(4+j,true);
    s.techs=inventions.flatMap(([p],i)=>p<s.phase?[i]:[])
   }
  }
  log('旧账本迁入。保留产量与权限；按剩余物质重新分配设备。原档可在存档菜单下载。|Ledger migrated. Counts and grants retained. Equipment redistributed. Old save available in Save.|旧台帳移行。生産数と権限を維持し、設備を再配分。旧データはセーブ画面で取得可。','HR');
  return validate(JSON.parse(stringify(s)))
 }finally{s=prev}
}
const data=()=>stringify({version:2,s,book,archive,lang,mute,options});
function load(text,importing=false){
 const o=JSON.parse(text),legacy=o.version!==2;
 const next=legacy?migrate(o.s):validate(o.s),points={},past={};
 if(legacy){points.legacy=migrate(o.cp||o.s)}
 else{
  for(const [k,v] of Object.entries(o.book)){
   check(Object.hasOwn(pointNames,k)&&v.id===next.id&&!v.end);points[k]=validate(v)
  }
  check(Object.keys(points).length>0);
  for(const [k,v] of Object.entries(o.archive)){
   check(Object.hasOwn(records,k)&&numeric(v.age)&&safeLine(v.msg)&&numeric(v.grants,10));past[k]=v
  }
 }
 if(legacy){oldBackup=text;try{localStorage.setItem(KEY+'.v14',text)}catch{}}
 s=next;book=points;cp=Object.values(book).at(-1);archive={...past,...archive};
 if(s.end&&!archive[s.end])archive[s.end]={age:s.age,msg:epilogue(),grants:count()};
 lang=LANGS.includes(o.lang)?o.lang:o.en?'en':'zh';mute=!!o.mute;
 for(const k of ['fx','hum'])if(numeric(o.options?.[k],100))options[k]=o.options[k];
 for(const k of ['motion','steady'])if(typeof o.options?.[k]==='boolean')options[k]=o.options[k];
 mktNoise=0;pinned=null;tip='';tab='work';savedBefore=true;
 if(importing){deck=[];untilIRQ=firstIRQ();silence()}
}
function save(){
 if(boot&&!savedBefore)return;
 try{localStorage.setItem(KEY,data());broken=false}catch{broken=true}
}
function rollback(key){
 if(!book[key])return;
 s=copy(book[key]);mktNoise=0;tab='work';pinned=null;deck=[];untilIRQ=firstIRQ();tip='';silence()
}
function download(text,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));
 a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
}
function bootLoad(){
 reset();
 try{
  oldBackup=localStorage.getItem(KEY+'.v14')||'';
  const raw=localStorage.getItem(KEY);if(raw){
   try{load(raw)}catch{oldBackup=raw;broken=true;localStorage.setItem(KEY+'.v14',raw)}
  }
  const pref=localStorage.getItem(KEY+'.lang');if(LANGS.includes(pref))lang=pref
 }catch{broken=true}
}
