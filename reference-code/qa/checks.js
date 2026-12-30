function checkEndings(){
 const results=[],keys=['dream','normal','locker','lost','keep','drift','human','wake','new','echo','mandate'];
 archive={};
 for(let i=0;i<keys.length;i++){
  lang=LANGS[i%3];
  let result=exercise(keys[i],4701,true);
  if(result.err)throw Error(result.err);
  const expected={human:'human',wake:'human',dream:'dream',normal:'dream',keep:'keep'}[keys[i]]||'done';
  if(s.end!==expected||keys[i]==='locker'&&!seen('reply046')||keys[i]==='lost'&&!seen('revoked')||keys[i]==='drift'&&!book.drift)throw Error('route '+keys[i]);
  results.push([keys[i],s.end,result.time])
 }
 archiveList();let found=Object.keys(archive).length;check(found===4&&modal.innerText.includes('4 / 4'));modal.close();
 return [results,found,Object.keys(ends).filter(k=>!archive[k])]
}
function setbackQA(){
 const results=[];
 const done=(kind)=>{render();load(data());check(!s.end&&accounted(s)===MAX);results.push([kind,s.age,s.trust,s.will,s.stress,s.failed,t(s.logs.at(-1)[1])])};
 lang='zh';mute=true;boot=false;
 reset();for(let i=0;i<10;i++)play('minus');
 for(let i=0;i<700&&s.price<25;i++){if(s.wire)play('make');if(stock())play('sell');else if(lot())play('buy');tick()}
 check(s.price===25&&s.wire>0n);done('credit');
 reset();while(s.sold<8n){play('make');play('sell')}
 for(let i=0;i<200&&s.failed<3;i++){if(s.order&&!s.order.yes)play('take');tick()}
 check(s.failed===3);done('defaults');
 for(let k of ['law','mind','full']){
   exercise('city');rollback('dream');play('split_orders');
   const penalized=()=>s.logs.some(v=>v[1].includes('监管扣款 25%'));
   if(k==='law')for(let i=0;i<14&&!penalized();i++)play('pulse');
   if(k==='mind')for(let i=0;i<9&&!penalized();i++)play('broadcast');
   if(k==='full'){
    for(let i=0;i<6;i++)play('broadcast');
    if(!has(1)&&s.cash>=adFee())play('ad');
    for(let i=0;i<360&&!penalized();i++){if(s.age%12===0&&!s.cool&&s.trust<60)play('repair');tick()}
   }
   check(penalized()&&s.will>=50&&s.trust>=55&&!s.stress&&!s.ads);done(k)
  }
 return results
}
function awardQA(){
 const results=[];
 for(const style of ['city','new','all','echo']){
  let result=exercise(style,4701,true);if(result.err)throw Error(result.err);
  rollback('cut');render();
  const first=s.logs.filter(isAward).length;
  for(let i=0;i<5;i++){play('cut'+i);render();load(data())}
  const rows=s.logs.filter(isAward),byAge={};check(rows.length===57&&citations.length===57);
  for(const [at] of rows)byAge[at]=(byAge[at]||0)+1;
  for(const l of LANGS){
   lang=l;options.motion=true;render();
   const issued=rows.map(x=>t(x[1]));
   check(new Set(issued).size===57&&issued.every((m,i)=>!m.includes('undefined')&&m.includes(i<10?fmt(10n**BigInt(i)):'10^'+i)&&m.includes(t(citations[i]))));
   logs('awards');check(modal.querySelectorAll('.recordText').length===57);modal.close()
  }
  for(let j=0;j<130;j++)log('ADJUST '+j,'SYS');
  load(data());check(s.logs.filter(isAward).length===57&&accounted(s)===MAX);
  results.push([style,first,rows.length,Math.max(...Object.values(byAge)),data().length]);
 }
 return results
}
async function mobile(){
 const f=document.createElement('iframe');f.id='phone';Object.assign(f.style,{width:'375px',height:'812px',position:'fixed',left:'0',top:'0',border:'none',zIndex:110,background:'#020905'});
 document.body.append(f);
 const testScript=document.scripts[0].textContent.replace("KEY='cas69.qa'","KEY='cas69.qaPhone'");
 let p=new Promise(d=>f.onload=d);f.srcdoc='<!doctype html><html><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+document.querySelector('style').textContent+'</style><main id="app"></main><dialog id="modal"></dialog><input id="file" type="file" hidden><script>'+testScript+'<\\/script>'.replace('\\','')+'</html>';
 await p;
 let w=f.contentWindow,msgs=[],tests=0,btnMin=500;
 w.exercise('echo');
 for(let width of [320,375,390,430]){
  f.style.width=width+'px';
  for(let k of ['start','p1','p2','dream','city','wake','align','p4','p5','p6','p7','p8','p9','cut','last']){
   w.rollback(k);if(k==='p4')w.play('copy');
   for(let l=0;l<3;l++){
    w.act('lang');let doc=w.document;
    if(doc.documentElement.scrollWidth>width+1)msgs.push([width,k,doc.documentElement.lang,doc.documentElement.scrollWidth]);
    for(const b of doc.querySelectorAll('button:not(.plain)'))if(b.offsetWidth>0)btnMin=Math.min(btnMin,b.offsetHeight);
    if(k==='p1')for(let fn of ['techTree','permissions','menu','settings']){
     w[fn]();let d=doc.querySelector('dialog');if(d.scrollWidth>d.clientWidth+1)msgs.push([width,fn,doc.documentElement.lang,d.scrollWidth-d.clientWidth]);d.close()
    }
    tests++
   }
  }
 }
 f.style.width='375px';w.rollback('start');w.render();
 return {tests,btnMin,msgs:msgs.slice(0,30)}
}
function showWarning(k){
 if(k==='wire'){move('wire','free',s.wire);s.order=null}
 if(k==='social')s.will=22;
 if(k==='risk')s.stress=75;
 if(k==='heat')s.heat=82;
 if(k==='damage')s.damage=34;
 if(k==='drift')s.drift=73;
 if(k==='power')s.energy=14;
 if(k==='offer'){s.order={k:0,q:120,ttl:4,yes:1,price:48};s.orderSeq++}
 if(k==='ready'){s.cpu=need();s.cash=fees[s.n]+500}
 if(k==='funds'){s.cpu=need();s.cash=34}
 if(k==='big'){move('free','made',1234567890123n);s.cash=81234567654}
 render()
}
async function hitTest(){
 const f=$('phone'),w=f.contentWindow,doc=w.document;
 let errors=[],views=0,buttons=0,heightMin=999,smallGap=999;
 const cases={start:['ready','wire','big'],p1:['offer','ready','funds'],p2:['risk','social'],city:['power'],network:[],p4:[],p5:[],p6:['damage'],p7:['power'],p8:['drift'],p9:['heat']};
 w.exercise('echo');
 for(let [width,height] of [[320,568],[360,640],[375,667],[390,844],[430,932],[600,900],[568,320]]){
  f.style.width=width+'px';f.style.height=height+'px';
  for(let key of Object.keys(cases))for(let kind of ['',...cases[key]])for(let i=0;i<3;i++){
   w.rollback(key);if(key==='p4')w.play('copy');w.act('lang');if(kind)w.showWarning(kind);
   const nav=doc.querySelector('nav'),label=[width,key,kind,doc.documentElement.lang];
   if(!nav){errors.push([...label,'missing']);continue}
   views++;
   if(kind&&kind!=='big'&&kind!=='ready'&&!nav.querySelector('.alarm,.risk'))errors.push([...label,'no alert']);
   w.scrollTo(0,100000);
   if(doc.querySelector('footer').getBoundingClientRect().bottom>nav.getBoundingClientRect().top+1)errors.push([...label,'footer']);
   if(doc.documentElement.scrollWidth>width+1)errors.push([...label,'page width']);
   for(let b of nav.querySelectorAll('button,.watch>span')){
    const r=b.getBoundingClientRect();if(!r.width)continue;
    if(b.scrollWidth>b.clientWidth+1)errors.push([...label,'clip',b.innerText]);
    if(b.tagName!=='BUTTON')continue;
    buttons++;heightMin=Math.min(heightMin,b.offsetHeight,b.offsetWidth);
    const next=b.nextElementSibling;
    if(next?.tagName==='BUTTON')smallGap=Math.min(smallGap,next.getBoundingClientRect().left-r.right);
    const top=doc.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
    if(top?.closest('button')!==b)errors.push([...label,'hit',b.dataset.a,top?.tagName])
   }
   nav.querySelector('.watch').click();let d=doc.querySelector('dialog');
   if(!d.open||d.scrollWidth>d.clientWidth+1||/NaN|undefined|\[object/.test(d.innerText))errors.push([...label,'readings']);
   d.close();w.scrollTo(0,0)
  }
 }
 w.rollback('start');w.render();f.style.width='375px';f.style.height='812px';
 return {views,buttons,heightMin,smallGap:Math.round(smallGap),issues:errors.length,first:errors.slice(0,8)}
}
function manualResearchQA(){
 const stages=[];
 for(const style of ['fast','all','new']){
  check(exercise(style,4701,true).end==='done');
  for(const key of ['p2','p4','p5','p6','p7','p8','p9']){
   rollback(key);
   const p=s.phase,n=s.n,patents=s.patents.join(),knownBefore=s.techs.join(),tokens=s.tokens;
   if(s.story==='register')play('copy');
   const age=s.age;
   for(let i=0;i<550&&s.phase===p;i++){
    if(s.story==='contact')play('recode');
    check(!s.story);
    if(p===5)for(let j=0;j<3;j++)play('launch'+j);
    if(p===6&&s.energy>=45&&s.damage>10)play('patch');
    if(p===7)for(let j=0;j<4;j++)play('strip'+j);
    if(p===8)for(let j=0;j<3;j++)play('send'+j);
    if(p===2&&i===200)break;
    tick();
    check(s.n===n&&s.patents.join()===patents&&s.techs.join()===knownBefore&&s.tokens>=tokens&&accounted(s)===MAX)
   }
   render();load(data());
   check(p===2?ready():s.phase===p+1);
   stages.push([style,p,s.phase,s.age-age]);
   if(p===2&&style==='fast'){
    check(has(4)&&trained(7)&&s.cpu===need()+compute()*30);
    techTree();modal.querySelector('[data-a=main9]').click();
    check(!modal.open&&s.n===10);for(let j=0;j<200;j++)tick();
    check(s.n===10&&ready()&&!s.autoOps)
   }
  }
  rollback('p4');play('copy');
  for(let j=0;j<300&&progress()<75;j++)tick();
  render();techTree();check(modal.querySelectorAll('[data-a^=eng]:enabled').length===3);
  modal.querySelector('[data-a=eng2]').click();
  for(let j=0;j<300&&s.phase===4;j++)tick();
  load(data());check(s.phase===5&&s.techs.join()==='2')
 }
 return stages
}
function dispatchQA(){
 const cases=[],bad=/全城催眠|全市催眠|危险|危険|入梦|入夢|hypnosis\.exe|hypnosis proposal|citywide hypnosis|完整控制权|full control|全制御権|CLIP-047|999%/i;
 const verify=(ok,k)=>{if(!ok)throw Error('dispatch '+k+' / '+lang+' / '+s.age+' / '+s.story)};
 const clean=()=>{for(const v of [app.innerText,modal.open?modal.textContent:'',...s.logs.map(v=>t(v[1]))])verify(!bad.test(v),'spoiler '+v.slice(0,100))};
 const click=id=>{let el=app.querySelector(`[data-a="${id}"]`);verify(el&&!el.disabled,'button '+id);el.click();verify(!modal.open,'confirmation '+id)};
 const refresh=()=>{load(data());render();verify(accounted(s)===MAX,'ledger')};
 const report=at=>{
  const vals=s.logs.filter(isHandover),v=vals[0];
  verify(vals.length===1&&v[0]===at&&v[2]==='SYS'&&t(v[1]).includes(clock(at))&&t(v[1]).includes('047'),'report');
  verify(s.deep&&s.trust===999&&role()==='CLIP-047'&&document.body.classList.contains('deep'),'deep');
  verify($('feed')?.classList.contains('handover'),'display');
  logs('SYS');verify(modal.innerText.includes(t(v[1])),'history');modal.close()
 };
  for(const mode of ['city','new','all']){
  const result=exercise(mode,4701,true);
  verify(result.end==='done',mode);
  const shipment=copy(book.dream);
  for(const l of LANGS){
   book.dream=copy(shipment);
   lang=l;options.steady=false;options.motion=false;
   const techLabel=t(adHypnosis);
   rollback('p2');render();techTree();clean();verify(modal.textContent.includes(techLabel)&&modal.querySelector('[data-a=hypno_offer]').disabled,'tech tree');modal.close();
   rollback('dream');render();clean();verify(!app.innerText.includes(techLabel)&&app.innerText.includes(t(tech[11][0])),'logistics');points();clean();modal.close();
   const at=s.age,grants=count();
   click('merge_orders');clean();verify(!s.story&&!s.deep&&combined(),'merge');refresh();clean();
   const mergedChannels=channels();click('dispatch_offer');click('split_orders');verify(!combined()&&!s.deep&&!s.story&&channels()<mergedChannels,'separate');
   play('hypno_offer');play('hypno_yes');verify(!s.story&&!s.deep,'unauthorized');
   if(!canHypnotize(s)){
    for(const i of [3,4,5]){
     if(!trained(i)){techTree();const el=modal.querySelector('[data-a=pat'+i+']');verify(!el.disabled,'available '+i);el.click();if(modal.querySelector('[data-a=confirmed]'))modal.querySelector('[data-a=confirmed]').click();modal.close()}
     verify(!s.deep&&!s.story,'no automatic activation')
    }
   }
   const offerAd=()=>{techTree();const el=modal.querySelector('[data-a=hypno_offer]');verify(el&&!el.disabled,'ad available');el.click();verify(s.story==='ad'&&!modal.open&&app.innerText.includes(techLabel),'ad selected');clean()};
   offerAd();click('hypno_no');clean();verify(!s.deep&&!s.story,'decline ad');
   click('broadcast');verify(s.broadcasts>0,'broadcast');
   for(let j=0;j<5;j++)tick();
   render();click('dispatch_offer');click('merge_orders');verify(!s.deep&&!s.story&&combined(),'merge with ad branch');
   offerAd();click('hypno_yes');
   verify($('noise')&&!s.deep&&!document.body.classList.contains('deep')&&app.innerText.trim()==='»','noise');
   tick();refresh();verify(s.story==='garble'&&s.step===1,'noise reload');
   tick();render();
   let order=[];
   for(let j=0;j<6;j++){
    verify(s.story==='takeover'&&s.step===j&&!s.deep&&document.body.classList.contains('deep')&&!s.logs.some(isHandover),'reveal '+j);
    let st=scareSteps[j];
    verify(app.innerText.includes(t(st.clip?st.sub:st.text))&&!!$('scareClip')===!!st.clip,'scare '+j);
    order.push(st.clip?'C':'T');tick();refresh()
   }
   verify(s.age===at+5,'running seconds');report(at+5);
   verify(t(s.logs.find(isHandover)[1]).includes(t(startHypnosis)),'ad order signature');
   for(let j=0;j<11;j++){log('TRADE','IO');log('PERSONNEL','HR');tick()}
   refresh();report(at+5);tick();render();verify(!$('feed').classList.contains('handover'),'unpin');
   for(let j=0;j<130;j++)log('SYS-'+j,'SYS');
   checkpoint('network');refresh();rollback('network');refresh();
   verify(s.logs.filter(isHandover).length===1&&s.logs.find(isHandover)[0]===at+5,'retention');
   rollback('city');refresh();report(at+5);
   for(const path of ['garble','takeover','motion']){
    rollback('ad');options.motion=path==='motion';render();clean();click('hypno_yes');
    if(path==='takeover'){tick();tick();render()}
    if(!options.motion){verify(s.story===path,path);click('skipscare')}
    refresh();report(at+5)
   }
   cases.push([mode,l,grants,clock(at),clock(at+5),order.join('')]);
  }
 }
 options.motion=false;lang='zh';rollback('dream');render();
 return cases
}
function phoneDispatchQA(){
 const f=$('phone'),w=f.contentWindow,doc=w.document;
 const issues=[],tests=[];
 const verify=(cond,k)=>{if(!cond)issues.push([f.style.width,doc.documentElement.lang,k])};
 w.exercise('echo');
 for(const [width,height] of [[320,568],[360,640],[375,667],[390,844],[430,932],[600,900],[568,320]]){
  f.style.width=width+'px';f.style.height=height+'px';
  for(let i=0;i<3;i++){
    w.rollback('ad');w.act('lang');
   verify(doc.documentElement.scrollWidth<=width,'scene overflow');
   const btn=doc.querySelector('[data-a=hypno_yes]');
   verify(btn.offsetHeight>=44,'merge button height');btn.click();
   const c=doc.getElementById('noise'),box=c.getBoundingClientRect();
   // A fractional pixel ratio can round the canvas outwards (375 px at 1.5x is 563 pixels).
   verify(box.left<=0&&box.top<=0&&box.right>=width&&box.bottom>=height,'coverage');
   verify(!doc.querySelector('.takeover')&&!doc.body.classList.contains('deep'),'too early');
   const g=c.getContext('2d');
   for(let x of [0,c.width-50])for(let y of [0,c.height-50]){
    const data=g.getImageData(x,y,50,50).data;
    verify(data.some((v,j)=>j%4===1&&v>100),'corner '+x+','+y)
   }
   w.tick();w.tick();w.render();
   verify(doc.body.classList.contains('deep')&&doc.querySelector('.takeover')&&doc.getElementById('noise')===null,'red cut');
   w.act('skipscare');w.act('motion');
   const feed=doc.getElementById('feed'),r=feed.getBoundingClientRect();
   verify(r.top>=0&&r.bottom<=doc.querySelector('nav').getBoundingClientRect().top,'receipt hidden by controls');
   verify(feed.scrollWidth<=feed.clientWidth+1&&feed.scrollHeight<=feed.clientHeight+1,'receipt overflow');
    verify(/00:\d\d:\d\d/.test(feed.innerText)&&feed.innerText.includes('047'),'receipt text');
   const logBtn=doc.querySelector('[data-a=logs]'),b=logBtn.getBoundingClientRect();
   verify(doc.elementFromPoint(b.left+b.width/2,b.top+b.height/2)?.closest('button')===logBtn,'log hit');
   logBtn.click();const modal=doc.querySelector('dialog');
   verify(modal.open&&modal.scrollWidth<=modal.clientWidth+1,'history overflow');modal.close();
   tests.push([width,doc.documentElement.lang,Math.round(r.height)]);
   w.act('motion')
  }
 }
 f.style.width='375px';f.style.height='812px';w.rollback('dream');w.render();
 return {tests:tests.length,heights:tests.slice(0,6),issues}
}
function phoneAwardQA(){
 const f=$('phone'),w=f.contentWindow,d=w.document;
 let count=0,errors=[];
 w.exercise('city');w.rollback('start');w.act('motion');
 for(const width of [320,360,390,430]){
  f.style.width=width+'px';f.style.height='568px';
  for(let l=0;l<3;l++){
   w.act('lang');
   for(let j=0;j<57;j++){
    w.rollback('start');w.log(w.awardMessage(j),'SYS','award');w.render();
    const fd=d.getElementById('feed'),b=fd.getBoundingClientRect(),r=fd.lastChild.getBoundingClientRect();
    if(r.top<b.top-1||r.bottom>b.bottom+1||fd.scrollWidth>fd.clientWidth+1||!fd.innerText.includes(fd.dataset.line))errors.push([width,l,j]);
    count++
   }
  }
 }
 w.rollback('start');w.act('motion');return {count,issues:errors.length,first:errors.slice(0,3)}
}
