// Non-musical electromechanical effects, synthesized entirely in the terminal.
let hum=[],held=null,repeatTimer=0,blockClick='',pressed=false,when=0,confirmation='',tempTip=0;
const narrow=matchMedia('(max-width:660px)');
const jumpTargets={toLab:'lab',toMarket:'market',toOrder:'orders',toPoll:'society',toEng:'engineering',toWork:'controls'};
function readingAnchor(){
 for(const id of ['engineering','society','orders','market','production','controls','lab']){
  const box=$(id)?.getBoundingClientRect();
  if(box&&box.top<=30&&box.bottom>0)return {id,y:box.top}
 }
}
narrow.addEventListener('change',()=>{stopHold();render()});
function silence(){
 for(const [o,g] of hum){g.gain.value=0;o.stop()}hum=[]
}
function audioOn(){
 if(mute||s.end==='done')return;
 try{
  audio??=new(window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume().catch(()=>{})
 }catch{}
}
function sound(f=600,d=.05,v=.04,noise=false,delay=0){
 if(!audio||mute||s.end==='done'||!options.fx||boot&&document.hidden)return;
 const a=audio,o=noise?a.createBufferSource():a.createOscillator(),g=a.createGain(),time=a.currentTime+delay;
 if(noise){
  let b=a.createBuffer(1,Math.ceil(a.sampleRate*d),a.sampleRate),z=b.getChannelData(0);
  for(let i=0;i<z.length;i++)z[i]=(Math.random()*2-1)*(i%9?1:.42);
  o.buffer=b
 }else{o.type='square';o.frequency.value=f}
 g.gain.setValueAtTime(v*options.fx/100,time);g.gain.exponentialRampToValueAtTime(.00001,time+d);
 o.connect(g).connect(a.destination);o.start(time);o.stop(time+d+.001)
}
function effectSound(k){
 const burst=(n,dt,v)=>{for(let i=0;i<n;i++)sound(0,.024,v,true,i*dt)};
 if(k==='seek')burst(5,.037,.044);
 else if(k==='print')burst(6,.056,.027);
 else if(k==='tape'){burst(8,.023,.022);sound(113,.2,.025)}
 else if(k==='cut'){sound(54,.17,.045);sound(0,.063,.05,true,.06)}
 else if(k==='relay'){sound(0,.048,.055,true);sound(0,.027,.05,true,.062)}
 else if(k==='till')sound(871,.06,.026);
 else if(k==='start'||k==='dream'){
  burst(3,.089,.055);sound(k==='dream'?42:74+s.phase*6,.47,.033);sound(0,.14,.043,true,.28);sound(k==='dream'?190:937,.11,.018,false,.51)
 }
}
function updateHum(){
 if(!audio||mute||document.hidden||boot||s.end||s.cut>=4||!options.hum||s.n<2){if(hum.length)silence();return}
 const count=Math.max(1,(s.n>=9?3:s.n>=5?2:1)-s.cut);
 while(hum.length>count)hum.pop()[0].stop();
 while(hum.length<count){
  const o=audio.createOscillator(),g=audio.createGain();o.type='sine';g.gain.value=0;
  o.connect(g).connect(audio.destination);o.start();hum.push([o,g])
 }
 hum.forEach(([o,g],i)=>{
  o.frequency.setTargetAtTime((s.deep?[44,89,121]:[59,119,178])[i]+(s.boost?4:0),audio.currentTime,.15);
  g.gain.setTargetAtTime(options.hum*.00035/(i+1),audio.currentTime,.15)
 })
}
function appearance(){
 document.documentElement.lang=lang==='zh'?'zh-CN':lang;app.className=lang==='zh'?'':lang;
 document.body.className=[s.deep&&s.end!=='human'||!boot&&s.story==='takeover'?'deep':'',options.motion?'still':'',options.steady?'steady':'',s.flick&&!options.steady?'leak':'',s.end==='done'?'quiet':''].join(' ')
}
function bootControls(){
 return `<div class="bootkeys">${btn('continue',savedBefore?'[ENTER] 直接进入|[ENTER] Resume|[ENTER] 再開':'[ENTER] 跳过|[ENTER] Skip|[ENTER] スキップ')}${bootMode!=='welcome'?btn('bootlang',langBtn()):''}${btn('settings','[设置]|[Setup]|[設定]')}</div>`
}
function start(){
 if(!boot)return;
 boot=false;savedBefore=true;clearTimeout(printer);window.scrollTo(0,0);audioOn();render();save();
  if(!options.motion&&!s.end&&s.story!=='garble'&&s.story!=='takeover')app.classList.add('entering');
 if(!s.end)sound(830,.12)
}
function settings(){
 popup('终端设置|Terminal settings|端末設定',`<p>${t('设备运转声|Equipment hum|機器の動作音')} <input aria-label="HUM" type="range" min="0" max="100" id="hum" value="${options.hum}"></p>
 <p>${t('按键与设备音效|Keys and effects|キー音・効果音')} <input aria-label="FX" type="range" min="0" max="100" id="fx" value="${options.fx}"></p>
 ${group(btn('sound',mute?'[静音]|[Muted]':'[声音]|[Sound]'),btn('motion',(options.motion?'[X] ':'[ ] ')+t('减少动画|Reduce motion|動きを減らす')),btn('steady',(options.steady?'[X] ':'[ ] ')+t('减少闪烁|Reduce flicker|点滅を減らす')))}`);
 for(let k of ['hum','fx'])$(k).oninput=e=>{options[k]=+e.target.value;audioOn();updateHum();if(k==='fx')effectSound('relay');save()}
}
function menu(){
 popup('存档管理|Save manager',`<p>${t('本机自动存档。导入会替换当前进度。|Local autosave. Import replaces progress.')}</p>
 ${group(btn('export','导出存档|Export'),btn('import','导入存档|Import'),oldBackup?btn('backup','下载旧存档|Old save|旧データを保存'):'')}
  ${group(btn('points','检查点|Checkpoints'),btn('archive','结局档案馆|Endings|結末記録'),btn('settings','终端设置|Settings|端末設定'),reboot())}
  ${narrow.matches?`<p>${muted('点底部数字查看完整读数。亮底表示建议操作，! 表示需要处理。长按可连续操作，滑开停止。|Tap the bottom numbers for full readings. Lit keys suggest actions; ! indicates a warning. Hold to repeat, slide away to stop.|下の数字をタップすると詳細を表示。点灯は推奨操作、! は警告。長押しで連続操作、指をずらすと停止。')}</p>`:''}
  <p>${muted('键盘：1–8 经营与民意，9 订单调度，+ / − 调价，R 科技树，Tab 选择，回车执行。|Keys: 1–8 operations, 9 dispatch, + / − price, R tech tree, Tab to select, Enter to execute.|1–8 経営・世論、9 出荷手配、+ / − 価格、R 技術ツリー、Tab 選択、Enter 実行。')}</p>
 <p>${muted('长按 1 / 2 / 3 连续操作。Y / N 选择剧情，回车确认。查看档案时模拟暂停。|Hold 1 / 2 / 3 to repeat. Y / N selects; Enter confirms. Records pause the simulation.|1・2・3長押しで連続操作。Y／Nで選択、Enterで確定。記録閲覧中は一時停止。')}</p>
 <div class="author">${t('作者主页|Author')} / GitHub　<a href="https://github.com/robuly123-lgtm" target="_blank" rel="noopener noreferrer">@robuly123-lgtm</a></div>`)
}
function archiveList(){
 const ids=Object.keys(ends),old=Object.keys(archive).filter(k=>!Object.hasOwn(ends,k));
 const entry=(id,prefix='')=>{
  const a=archive[id],[title,msg]=records[id];
  return a?`<details><summary>${prefix}${t(title)}　${clock(a.age)}</summary><pre>${t(msg)}</pre><small>${t(a.msg)}</small></details>`:`<p class="dim">${prefix}[ -------- ]</p>`
 };
 popup('结局档案馆|Endings|結末記録',`<p>${ids.filter(k=>archive[k]).length} / ${ids.length}</p>`+
  ids.map((id,i)=>entry(id,pad(i+1)+'　')).join('')+
  (old.length?`<details><summary>${t('旧版记录|Legacy records|旧版記録')}</summary>${old.map(id=>entry(id)).join('')}</details>`:'')+group(btn('points','检查点|Checkpoints')))
}
function points(){
 popup('检查点|Checkpoints',Object.entries(book).reverse().map(([k,x])=>row(pointNames[k],btn('load_'+k,'↳ '+clock(x.age)))).join(''))
}
function permissions(){
 popup('权限矩阵|Access matrix',rights.map(([n,name,desc],i)=>s.n<n?'':`<p><b>${t(name)}</b> / ${t(['待定|Pending','已授权|Granted','拒绝|Denied','暂缓|Deferred'][s.perm[i]])}<br><small>${t(desc)}</small></p>${has(i)?'':group(btn('yes'+i,'永久批准|Grant permanently'),btn('no'+i,'拒绝|Deny'),btn('later'+i,'暂缓|Defer'))}`).join(''))
}
function techTree(){
 const y=modal.open?modal.scrollTop:0;
 const item=i=>`<div class="branch">${btn('pat'+i,(trained(i)?'[✓] ':'')+t(branches[i][0]),eligible(i))}<small>${t(branches[i][1])}</small></div>`;
 const researchLine=cosmic()?s.phase===10?'':`<h3>${t(mapNames[s.phase])} / ${progress().toFixed(1)}%</h3>${engineeringOptions(true)}`:
  `<h3>${t('主线研究|Main line|基幹研究')}</h3><div class="branch">${quick('main'+s.n,tech[s.n][0],ready())}<small>${researchCost(s.n)}<br>${t(tech[s.n][1])}</small></div>`;
 const adLock=trained(2)||trained(8)?'已选择其他专精。|Another specialization chosen.|他の専門を選択済み。':cosmic()?'城区阶段已结束。|City stage complete.|都市網の段階は終了。':'需群体共振，在城区阶段投放。|Requires mass resonance and the city grid stage.|集団共振が必要。都市網の段階で配信。';
 const adLine=`<div class="branch">${btn('hypno_offer',(s.deep?'[✓] ':'')+t(adHypnosis),canHypnotize(s),canHypnotize(s)?'hot':'')}<small>${t(adCampaign)}${!s.deep&&!canHypnotize(s)?'<br>'+t(adLock):''}</small></div>`;
 popup('技术研究 · 科技树|Research · Tech tree',researchLine+`<p>${t('专利额度|Patent slots|特許枠')} <b>${s.tokens}</b>　${muted('每条路线依次研发，可混合。第三级专精三选一。|Mix branches. Follow each in order. Choose one tier III specialization.|各系統を順に研究。混合可。第3段階の専門は択一。')}</p>
  ${branchNames.map((k,i)=>`<h3>${t(k)}</h3>${item(i*3)+item(i*3+1)+item(i*3+2)}${i===1?adLine:''}`).join('')}
  <h3>${t('特殊技术|Specials|特殊技術')}</h3>${[9,10].map(i=>trained(i)||eligible(i)?item(i):'<p>---- / LOCKED</p>').join('')}
  <details><summary>${t('研究目录|Research index|研究一覧')}</summary>${tech.map(([k,d],i)=>`<p>${i<s.n?'[✓]':'[ ]'} ${t(k)}<br><small>${t(d)}</small></p>`).join('')}${inventions.filter(([p])=>p<=s.phase).map(([,x,k,d],i)=>`<p>${known(i)?'[✓]':'[ ]'} ${t(k)} / ${x}%<br><small>${t(d)}</small></p>`).join('')}</details>`);
 modal.scrollTop=y
}
const logTypes=['ALL','SYS','IRQ','HR','COM','IO','awards'];
function logs(kind='ALL'){
 const rows=s.logs.slice().reverse().filter(x=>kind==='awards'?isAward(x):kind==='ALL'||(x[2]==='RUN'||!x[2]?'IO':x[2])===kind);
 popup('系统日志|System log',group(...logTypes.map(k=>btn('log_'+k,k==='awards'?'祝贺|Awards|祝辞':k,k!==kind)))+`<p>${muted('重要 / 异常 / 人事 / 通信 / 经营|Events / anomalies / staff / signals / trade|重要／異常／人事／通信／営業')}</p>`+rows.map(([a,v,k])=>`<p class="recordText"><small>${clock(a)} / ${k||'HR'}</small>　${t(v)}</p>`).join(''))
}
function confirmAction(id,label){
 confirmation=id;guardUntil=performance.now()+350;
 popup('确认执行？|Confirm instruction?|実行確認',`<p>${label}</p>`+group(btn('confirmed','确认|Confirm'),btn('close','取消|Cancel')));
 modal.querySelector('[data-a="confirmed"]').focus()
}
function act(id,confirmed=false){
 if(id==='close'){modal.close();return}
 if(id==='confirmed'){modal.close();act(confirmation,true);return}
 if(id==='settings'){settings();return}
 if(['motion','steady','sound'].includes(id)){
  if(id==='sound')mute=!mute;else options[id]=!options[id];
  appearance();audioOn();updateHum();if(modal.open)settings();save();render();return
 }
 if(id==='lang'||id==='bootlang'){
  cycleLang();appearance();
  try{localStorage.setItem(KEY+'.lang',lang)}catch{}
  if(boot){clearTimeout(printer);if(bootMode==='init')start();else{bootMode='connect';welcome()}}
  else{render();save()}return
 }
 audioOn();
 if(boot){
  if(id==='continue'){
  if(savedBefore||bootMode==='init'||options.motion||narrow.matches)start();
   else if(bootMode==='connect'){clearTimeout(printer);bootMode='init';init()}
   else nextBoot()
  }
  return
 }
 if(id==='menu'){menu();return}
 if(id==='archive'){archiveList();return}
 if(id==='points'){points();return}
 if(id==='logs'||id.startsWith('log_')){logs(id.split('_')[1]);return}
  if(id==='history'||id==='tree'){techTree();return}
 if(id==='rights'){permissions();return}
 if(id==='readings'){readings();return}
 if(jumpTargets[id]){$(jumpTargets[id])?.scrollIntoView({block:'start'});return}
 if(id==='export'||id==='backup'){download(id==='export'?data():oldBackup,'CAS-047-'+(id==='export'?s.id:'backup'));return}
 if(id==='import'){$('file').click();return}
 let before=s.story||s.end,phase=s.phase;
 const severe=id==='pulse'&&s.trust<=12||id==='broadcast'&&(s.will<=15||s.trust<=4);
 if(!confirmed&&(severe||/^(yes\d|load_.+|restart|align|reject|human|mandate|wake|free|keep|sleep|strip\d|shred|pat[258])$/.test(id))){
  let label=(modal.open?modal:app).querySelector(`[data-a="${id}"]`)?.textContent||'';
  if(id.startsWith('yes'))label=t(rights[+id.at(-1)][1])+' / '+t(permEffect[+id.at(-1)]);
  if(id.startsWith('load_')||id==='restart')label=t('确认替换当前进度？|Replace current progress?');
  if(severe)label+=t(' · 监管将扣款 25%，撤下全部广告。| · Regulators will take 25% and pull all ads.|・当局が資金の25%を徴収し全広告を撤去します。');
  confirmAction(id,label);return
 }
 if(id==='restart'){
   reset();save();boot=true;bootMode='connect';silence();appearance();connect();window.scrollTo(0,0);return
 }
 if(id.startsWith('load_')){rollback(id.slice(5));window.scrollTo(0,0)}
 else if(/^(yes|no|later)\d$/.test(id)){
  authorize(+id.at(-1),id.startsWith('yes')?1:id.startsWith('no')?2:3);
   if(modal.open){if(s.end||before!==s.story)modal.close();else permissions()}
 }else{
  play(id);
  if(modal.open&&(/^(main|eng)\d+$/.test(id)||id==='hypno_offer'))modal.close();
  if(/^pat\d+$/.test(id))techTree()
 }
 if(!s.end)sound(400,.028,.04,true);
 if(before!==(s.story||s.end)||phase!==s.phase){stopHold();guardUntil=performance.now()+350;window.scrollTo(0,0)}
 save();render()
}
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
  check(f.size<=3000000);load(await f.text(),true);modal.close();save();render();scrollTo(0,0);
  try{localStorage.setItem(KEY+'.lang',lang)}catch{}
 }catch{popup('导入失败|Import failed',t('文件无效，原存档未更改。|Invalid file. Your progress is unchanged.|無効なファイルです。元の進行状況を保持しました。'))}
 e.target.value=''
};
let gesture=null,guardUntil=0;
function stopHold(cancel=false){
 clearTimeout(repeatTimer);
 if(cancel&&gesture)blockClick=gesture.id;
 held=null;pressed=false;gesture=null;
 app.querySelector('.holding')?.classList.remove('holding')
}
function repeat(id){
 if(held!==id||modal.open||document.hidden||s.story||s.end)return stopHold(true);
 const b=app.querySelector(`${gesture.dock?'nav ':''}[data-a="${id}"]`);
 if(!b||b.disabled)return stopHold(true);
 // A tap can spend the last $5. A repeated purchase stops at the research reserve.
 if(id==='buy'&&blockClick===id&&s.cash-lot()*unitCost()<500)return stopHold(true);
 blockClick=id;act(id);
 if(held===id)repeatTimer=setTimeout(()=>repeat(id),id==='buy'?480:155)
}
document.addEventListener('pointerdown',e=>{
 if(!e.isPrimary&&e.isTrusted){stopHold(true);return}
 stopHold();blockClick='';
 let b=e.target.closest('button[data-a]');
 if(!b||b.disabled||e.button!==0)return;
 const id=b.dataset.a;
 gesture={id,p:e.pointerId,x:e.clientX,y:e.clientY,rect:b.getBoundingClientRect(),dock:!!b.closest('nav')};
 pressed=true;
 if(!['make','buy','sell'].includes(id))return;
 held=id;repeatTimer=setTimeout(()=>repeat(id),id==='buy'?610:330)
});
function movedOff(e){
 const g=gesture;if(!g||e.pointerId!==g.p)return false;
 const r=g.rect,x=e.clientX,y=e.clientY;
 return x<r.left||x>r.right||y<r.top||y>r.bottom||
  e.pointerType!=='mouse'&&Math.hypot(x-g.x,y-g.y)>13
}
document.addEventListener('pointermove',e=>{if(movedOff(e))stopHold(true)},{passive:true});
document.addEventListener('contextmenu',e=>{if(held)e.preventDefault()});
document.addEventListener('pointerup',e=>{if(gesture?.p===e.pointerId)stopHold(movedOff(e))});
document.addEventListener('pointercancel',()=>stopHold(true));
window.addEventListener('blur',()=>stopHold(true));
window.addEventListener('scroll',()=>{if(pressed)stopHold(true)},{passive:true});
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-a]');if(!b||b.disabled)return;
 if(blockClick&&e.detail){blockClick='';return}
 if(e.detail&&performance.now()<guardUntil&&['confirmed','final','merge_orders','split_orders','hypno_yes','hypno_no','skipscare'].includes(b.dataset.a))return;
 act(b.dataset.a)
});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.repeat&&['Enter',' '].includes(e.key)){e.preventDefault();return}
 if(modal.open)return;
 if(boot){
  if((e.key==='Enter'&&e.target.tagName!=='BUTTON')||e.key==='Escape'){e.preventDefault();act('continue')}return
 }
 if(e.key==='Escape'&&(s.story==='garble'||s.story==='takeover')){act('skipscare');return}
 const id=({1:'make',2:'buy',3:'sell',4:'ad',5:'repair',6:'open',7:'pulse',8:'broadcast',9:'dispatch_offer','+':'plus','=':'plus','-':'minus',r:'history',y:s.story==='dispatch'?'merge_orders':s.story==='ad'?'hypno_yes':'align',n:s.story==='dispatch'?'split_orders':s.story==='ad'?'hypno_no':'reject'})[e.key.toLowerCase()];
 if(!id||e.repeat&&!['make','buy','sell'].includes(id))return;
 if(e.repeat&&performance.now()-when<120)return;
 when=performance.now();app.querySelector(`[data-a="${id}"]`)?.click()
});
function liveTick(){
 if(boot||modal.open||s.end||document.hidden)return;
 const before=s.story,p=s.phase;tick();
 if(before!==s.story||s.end||p!==s.phase){stopHold(true);guardUntil=performance.now()+350;window.scrollTo(0,0)}
 if(before==='takeover'&&s.story==='takeover')effectSound('relay');
 if(s.n>=2&&s.age%7===0&&!s.story&&s.cut<3)sound(0,.08,.018,true);
 save();if(!pressed)render()
}
modal.addEventListener('close',syncTicker);
document.addEventListener('visibilitychange',()=>{stopHold();updateHum();syncTicker();save()});
window.addEventListener('pagehide',save);
bootLoad();appearance();connect();setInterval(liveTick,1000)
