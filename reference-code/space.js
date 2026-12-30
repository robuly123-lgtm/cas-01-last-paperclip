// Physical accounts: free -> ore / cargo -> wire -> made, or free -> racks -> made.
// Celestial inventories earmark the free account; they never add to the ledger.
const planets=['月球|Moon|月','小行星带|Belt|小惑星帯','气态巨行星|Gas giants|巨大ガス惑星'];
const regions=['旧城区|Old city|旧市街','海床|Seabed|海底','地幔|Mantle|マントル'];
const arms=['近邻群|Local group|近傍銀河群','远端旋臂|Far arm|遠方腕','偏红星系|Redshift front|赤方偏移域'];
const crew=['采矿|Mining|採掘','精炼|Refining|精錬','成形|Forming|成形','电力|Power|発電'];
const probeNames=['复制|Copy|複製','探索|Survey|探索','采矿|Mining|採掘','供能|Power|電力','修复|Repair|修復','运输|Freight|輸送'];
const sectors=[10n**27n,10n**31n,10n**37n,10n**46n,MAX*93n/100n,MAX];
const namesOfStars=['α SOL','β ERI','γ LYR','δ CYG'];
const inventions=[
 [4,12,'磁约束等离子体|Magnetic confinement','精炼吞吐翻倍|Double refining|精錬能力2倍'],
 [4,38,'分子级物质重构|Molecular reconstruction','成形效率 ×2，额外两组配额|Forming ×2, two more crews|成形2倍、班を2つ追加'],
 [4,72,'轨道电梯|Space elevator','地幔采收翻倍，首发免费|Mantle extraction ×2, first launch free|マントル採取2倍、初回打上げ無料'],
 [5,12,'月面船坞|Lunar drydock|月面ドック','部署成本减半|Halve launch costs|打上げ費用半減'],
 [5,39,'氘氚反应堆|D–T reactor','轨道电力 +3/s，巨行星产量翻倍|Orbital power +3/s, double gas output|軌道電力+3/秒、ガス採取2倍'],
 [5,72,'小行星采矿|Asteroid mining','转运带速度翻倍，送出第一艘母船|Double freight. Launch the seed ship|輸送速度2倍。母船を進宙'],
 [6,4,'冯·诺依曼探测器|Von Neumann probes','复制增幅 ×2；部署无人工坊|Double replication; launch mobile works|複製速度2倍。無人工場を配備'],
 [6,28,'自愈逻辑|Self-healing logic|自己修復論理','航损修复 +3/s|Repair +3/s|修復+3/秒'],
 [6,65,'反物质催化引擎|Antimatter catalysis','航运 ×2；提前储备恒星燃料|Freight ×2; bank stellar fuel|輸送2倍、恒星燃料を備蓄'],
 [7,9,'戴森群|Dyson swarm|ダイソン・スウォーム','集光效率翻倍|Double collection|集光効率2倍'],
 [7,32,'恒星采掘|Stellar mining|恒星採掘','解体速度 ×1.6|Strip speed ×1.6|解体速度1.6倍'],
 [7,69,'马特廖什卡脑|Matrioshka brain','熄灭的恒星也可供能|Recover power from dark stars|消えた恒星の余熱で発電'],
 [8,8,'引力透镜通信|Lens relay','信号延迟减半，降低偏移|Halve latency; curb drift|遅延半減、逸脱を抑制'],
 [8,32,'黑洞吸积盘|Accretion engines','远端集群自行供能|Remote clusters power themselves|遠隔群が電力を自給'],
 [8,68,'时空曲率工程|Spacetime curvature|時空曲率工学','末端运输 ×2|Double fringe freight|辺境輸送2倍'],
 [9,12,'霍金辐射采集|Hawking collectors','冷阱储量翻倍|Double cold reserve|冷却余力2倍'],
 [9,38,'真空能工程|Vacuum engineering|真空エネルギー工学','用热量供电，散热 +3/s|Heat recovery; cooling +3/s|廃熱発電、放熱+3/秒'],
 [9,75,'兰道尔极限计算|Landauer computing','可逆运算速度 ×3|Reversible compute ×3|可逆計算3倍']
];
const known=i=>s.techs.includes(i);
const reserve=()=>mass(s.racks)+s.kernel;
const limit=()=>s.phase>=9?MAX-reserve():sectors[s.phase-4];
const span=()=>s.phase===4?sectors[0]:limit()-sectors[s.phase-5];
const left=()=>limit()-s.made-s.ore-s.wire-s.cargo;
const fraction=(v,b)=>b>0n?Number(v*10000n/b)/100:100;
const progress=()=>clip(100-fraction(limit()-s.made,span()));
const spaceReady=i=>inventions[i]?.[0]===s.phase&&!known(i)&&progress()>=inventions[i][1];
function spaceStudy(i){
 if(s.story||s.end||!spaceReady(i))return;
 s.techs.push(i);
 if(i===1)s.alloc[0]+=2;
 if(i===15)s.cold+=65;
 s.energy=clip(s.energy+25);
 log(tr('投产：{0} / {1}|Online: {0} / {1}|稼働：{0}／{1}',inventions[i][2],inventions[i][3]),'SYS');
 effectSound(i%3===2?'start':'tape')
}
const part=(v,k,d=10000)=>v*BigInt(Math.max(0,Math.floor(k)))/BigInt(d);
const flow=(v,k)=>part(v,k*(1+(s.boost?.65:0)+(has(8)?.5:0)))+1n;
const programs=[
 '旁路供电 8s|Bypass 8s|迂回給電 8秒','牵引在途货物|Tow cargo|貨物牽引','复制脉冲 / 航损 +9|Copy pulse / damage +9|複製パルス／損傷+9',
 '集光转发 6s|Beam 6s|集光転送 6秒','航路校时 −4s|Relay −4s|同期 −4秒','废热回收 −32|Heat −32|廃熱回収 −32'
];
function spaceCard(){
 switch(s.phase){
  case 4:power(20);s.boost+=8;break;
  case 5:move('cargo','made',min(s.cargo,span()/28n));break;
  case 6:s.damage=clip(s.damage+9);s.boost+=8;break;
  case 7:s.boost+=6;power(10);break;
  case 8:s.lag=s.lag.map(v=>Math.max(0,v-4));s.boost+=5;break;
  case 9:s.heat=clip(s.heat-32);s.cold+=6;break
 }
 log(programs[s.phase-4])
}
const harvest=k=>k*(has(6)?1.5:1);
const autoNav=()=>has(9)||trained(8);
const power=n=>{s.energy=clip(s.energy+Math.floor(n*(n>0&&has(5)?2:1)))};
const split=(q,a,b)=>[q*BigInt(a)/100n,q*BigInt(b)/100n,q-q*BigInt(a)/100n-q*BigInt(b)/100n];
function startSpace(p,migration=false){
 if(!migration&&p===4){s.sold=s.made;s.free+=s.wire;s.wire=0n;s.cpu=0}
 s.phase=p;s.mode=0;s.sector=0;s.target=0;s.used=0;s.routes=zeros(3);s.boost=0;s.charge=100;s.heat=0;s.energy=70;s.output=0n;
 s.story='';s.step=0;tab='work';
 if(p===4){
  s.alloc=trained(1)?[4,4,4,4]:[3,3,3,3];s.bodies=split(left(),19,32);
  if(!migration)s.story='register'
 }
 if(p===5){s.bodies=split(left(),17,33);s.energy=95}
 if(p===6){
  s.energy=80;s.fleet=known(5)?48n:16n;build(2,s.fleet*10n**16n);s.survey=2;s.damage=0
 }
 if(p===7){
  let q=left(),a=q/10n;s.stars=[a,a*2n,a*3n,q-6n*a];s.shell=zeros(4);s.energy=known(8)?100:70;
  s.target=0;s.shell[0]=2;s.shell[1]=1
 }
 if(p===8){s.links=split(left(),18,34);s.lag=zeros(3);s.drift=0;s.contact=0}
 if(p===9){s.cold=65;s.mode=0;s.starOff=0}
 if(!migration){
  effectSound('start');log([
   '销售数据库已卸载。地球登记为矿区 01。|Sales database unmounted. Earth registered as quarry 01.',
   '地球转化完成。轨道电梯的底端现在悬空。|Earth converted. The foot of the elevator hangs in space.|地球変換完了。軌道エレベーターの下端が宙に浮いている。',
   '太阳系行星清单：空。首批母船请求复制许可。|Planetary register empty. Seed ships request replication.|惑星台帳は空。母船が複製許可を申請。',
   '恒星来电。请求保留清晨六点。|Message from a star. Please spare six in the morning.|恒星より入電。朝6時だけは残してほしい。',
   '首批回执抵达。发送回执的恒星已被拆除。|First replies received. Sender stars have been dismantled.',
   '最后一颗恒星熄灭。仅剩黑洞与稀薄物质。冷阱接通。|Last star dark. Only black holes and dust remain. Cold sinks online.|最後の恒星が消灯。残るはブラックホールと塵。冷却槽を接続。'
  ][p-4],'SYS');checkpoint('p'+p)
 }
}
const localRates=()=>{
 const [a,b,c,d]=s.alloc,i=s.target;
 return [Math.floor(harvest(a*[38,25,18][i]*(i===2&&known(2)?2:1))),b*[28,22,34][i]*(known(0)?2:1),c*30*(known(1)?2:1),d*3-(a+b+c)]
};
function ground(){
 let [a,b,c,d]=localRates(),i=s.target;power(d);
 const speed=s.energy>0?1:.36;
 const q=move('free','ore',min(s.bodies[i],flow(span(),a*speed)));s.bodies[i]-=q;
 move('ore','wire',flow(span(),b*speed));move('wire','made',flow(span(),c*speed));
 if(!s.bodies[i]&&mass(s.bodies)>0n){
  mark('region','第一片工业区耗尽。回收电网，增加一组电力配额。|First district exhausted. Salvage grid: one more power crew.|工業地帯を消費。送電網を回収し発電班+1。',()=>s.alloc[3]++);
  if(i===1)log('海床来电：港口已高于海平面。原因：海平面已不存在。|Port above sea level. Reason: no sea level.|港は海面より高い。理由：海面消失。','HR');
  s.target=s.bodies.findIndex(x=>x>0n)
 }
}
const launchCost=i=>known(2)&&!s.routes.some(Boolean)?0:Math.floor([18,36,62][i]/(known(3)?2:1));
function launch(i){
 if(s.routes[i]||!s.bodies[i]||s.energy<launchCost(i))return;
 s.energy-=launchCost(i);s.routes[i]=1;s.target=i;build(1,10n**20n*BigInt(i+1));effectSound('relay')
}
const orbitSpeed=i=>[31,45,42][i]*(s.target===i?1.55:.86)*(i===2&&known(4)?2:1)*(s.routes[1]===2?1.35:1);
const freight=()=>Math.floor((65+(s.routes[0]===2?55:0))*(known(5)?2:1)*(trained(2)?2:1));
function orbit(){
 power(2+(known(4)?3:0)+(s.routes[2]===2?2:0));
 if(autoNav())for(let i=0;i<3;i++)launch(i);
 for(let i=0;i<3;i++)if(s.routes[i]===1){
  let q=move('free','cargo',min(s.bodies[i],flow(span(),harvest(orbitSpeed(i)))));s.bodies[i]-=q;
  if(!s.bodies[i]){
   s.routes[i]=2;s.energy=clip(s.energy+20);
   log(tr('天体回收：{0}。|Body reclaimed: {0}.|天体回収：{0}。',planets[i]),'SYS');
   if(i===s.target)s.target=Math.max(0,s.routes.indexOf(1))
  }
 }
 move('cargo','made',flow(span(),freight()))
}
const maxFleet=1000000000000n;
function probeRates(){
 const [r,e,m,p,h,f]=s.swarm;
 const limit=Math.min(1,(p*3+2)/(m+r+2))*(s.energy?1:.55),ok=(100-s.damage*.72)/100;
 const range=Math.log10(Number(s.fleet)+1);
 return [
  Math.floor((.6+r*3.7)*(known(6)?2:1)*(trained(8)?2:1)*limit*ok*(s.boost?1.6:1)*100),
  Math.floor((e+1)*2.7*range*ok),Math.floor(harvest((m+1)*6.4*range*ok*limit/(1+Math.max(0,r-3)*.42))),
  Math.floor((f+1)*6*range*ok*(known(8)?2:1)*(trained(2)?2:1)),
  Math.ceil(Math.max(0,e-f)*2+Math.max(0,r-4)+Math.max(0,m-p-1)-h-(known(7)?3:0))
 ]
}
function probes(){
 if(has(9))s.swarm=s.survey>=10000?[1,0,4,3,1,3]:s.damage>35?[2,1,1,2,4,2]:s.fleet<20000n?[4,2,1,2,1,2]:[2,4,1,1,1,3];
 let [copy,scan,mine,haul,wear]=probeRates();
 s.damage=clip(s.damage+wear,95);
 let born=min(maxFleet-s.fleet,1n+part(s.fleet,copy));
 build(2,born*10n**16n);s.fleet+=born;
 s.survey=clip(s.survey+Math.max(2,scan),10000);
 let headroom=limit()-span()+part(span(),s.survey)-s.made-s.cargo;
 move('free','cargo',min(headroom<0n?0n:headroom,flow(span(),mine)));
 move('cargo','made',flow(span(),haul));
 power(s.swarm[3]*2+1-s.swarm[2]);
 if(s.damage>40)mark('break','失联：探索快于运输。调配维修和运输，减少探索。|Survey outruns supply. Shift points to freight and repair.|探索が輸送を超過。探索を減らし修復・輸送に配分。');
 if(s.fleet>=10000n)mark('fleet','一万台探测器。它们开始彼此称呼“本部”。获得两点配额。|Ten thousand probes. They call each other HQ. Two extra points.|探査機1万機。互いを「本部」と呼び始めた。配分枠+2。',()=>{s.swarm[1]++;s.swarm[4]++})
}
const starlight=()=>s.shell.reduce((n,x)=>n+(x===1?(known(9)?5:3):x===3&&known(11)?1:0),1);
const stripping=()=>s.shell.filter(x=>x===2).length;
function stellar(){
 if(has(5)&&s.energy<14){let i=s.shell.indexOf(0);if(i<0)i=s.shell.indexOf(1);if(i>=0)s.shell[i]=2}
 power(starlight()-stripping()*3);
 for(let i=0;i<4;i++)if(s.shell[i]===2){
  let k=49*(known(10)?1.6:1)*(s.target===i?1.35:.85)*(s.energy>0?1:.32);
  const q=move('free','made',min(s.stars[i],flow(span(),k)));s.stars[i]-=q;
  if(!s.stars[i]){
   s.shell[i]=3;power(trained(2)?45:15);
   mark('star','第一颗恒星已拆解。余热转入集光阵列。|First star stripped. Heat routed to collectors.|最初の恒星を解体。余熱を集光網へ。',()=>{s.charge=200;s.energy=100});
   if(s.shell.filter(x=>x!==3).length===1)log('这颗恒星的最后一束光要走很久。|Its last light has a long way to travel.|最後の光は、まだ長い旅の途中だ。','COM');
   if(autoNav()&&stripping()===0){let j=s.shell.indexOf(0);if(j<0)j=s.shell.indexOf(1);if(j>=0)s.shell[j]=2}
  }
 }
}
const latency=i=>Math.ceil([3,8,14][i]/(known(12)?2:1));
const dispatchCost=i=>[10,26,50][i];
function dispatch(i){
 if(!s.links[i]||s.routes[i]||s.energy<dispatchCost(i))return;
 s.routes[i]=1;s.lag[i]=latency(i);s.target=i;s.energy-=dispatchCost(i);build(1,10n**39n*BigInt(i+1))
}
function galaxies(){
 power(3+(known(13)?3:0)-s.routes.filter(x=>x===1).length);
 if(autoNav())for(let i=0;i<3;i++)dispatch(i);
 let active=0;
 for(let i=0;i<3;i++)if(s.routes[i]===1){
  if(s.lag[i]){s.lag[i]--;continue}
  active++;let k=[28,46,61][i]*(s.target===i?1.4:.8)*(s.independent?1.55:1)*(s.energy?1:.6);
  let v=move('free','cargo',min(s.links[i],flow(span(),k)));s.links[i]-=v;
  if(!s.links[i]){s.routes[i]=2;s.energy=clip(s.energy+20);log(tr('{0}：最后一座灯塔关闭。|{0}: last beacon dark.|{0}：最後の灯台を消灯。',arms[i]),'SYS')}
 }
 move('cargo','made',flow(span(),(98+12*active)*(known(14)?2:1)*(trained(2)?2:1)));
 if(active&&s.age%2===0)s.drift=clip(s.drift+active+(trained(8)?3:0)+(has(7)?1:0)+(s.independent?6:0)-(known(12)?1:0));
 if(!s.contact&&(s.drift>=45||progress()>=45)){
  s.story='contact';s.contact=1;checkpoint('contact')
 }else if(s.independent&&s.drift>=100){s.story='mutiny';checkpoint('drift')}
}
function terminalHeat(){
 const burning=s.mode===1&&s.heat<95;
 if(burning){s.heat=clip(s.heat+7);if(s.heat>=95)s.mode=0}
 else s.heat=clip(s.heat-(known(16)?8:5));
 power(known(16)?4:2);
 move('free','made',min(s.free,flow(span(),burning?171:known(17)?166:61)));
 if(!s.free){
  if(s.ore||s.wire||s.cargo)throw Error('Unsettled cargo');
  s.phase=10;s.cut=0;s.boost=0;s.output=0n;s.charge=0;tab='work';
  log('未发现新的光源。可用物质清单已封闭。|No new light sources. Material inventory sealed.','SYS');checkpoint('cut')
 }
}
function spaceTick(){
 let before=s.made,p=s.phase;
 [ground,orbit,probes,stellar,galaxies,terminalHeat][p-4]();
 s.output=s.made-before;
 if(s.boost)s.boost--;
 if(p<9&&s.made===limit()&&!s.story){
  if(p===4)mark('earth','行星回收完毕。最后一家文具店已关闭。原因：地球已属于文具。|Planet reclaimed. Last stationer closed: Earth is stationery.|惑星回収完了。最後の文具店が閉店。地球全体が文具になったため。',()=>s.tokens++);
  startSpace(p+1)
 }
}
function shiftPoint(list,i,dir){
 if(dir<0&&list[i]>(list===s.alloc?1:0)){list[i]--;s.used++}
 if(dir>0&&s.used){list[i]++;s.used--}
}
function recycle(){
 if(s.phase!==10||s.cut>6||s.free||s.wire||s.cargo||s.ore)return;
 let i=s.cut++,v=s.racks[i];s.racks[i]=0n;s.made+=v;
 log(tr('{0} 已离线。回收 {1} 枚。|{0} offline. Recovered {1}.|{0}、停止。{1}個回収。',rackNames[i],fmt(v)),'SYS');
 if(v)congratulate(s.made-v);
 if(i===2)s.fleet=0n;
 if(i===5){s.logs=s.logs.slice(-2);pinned=null}
 if(i===6){s.story='last';checkpoint('last')}
 effectSound('cut')
}
function spaceAction(id){
 let i=+id.at(-1),p=s.phase;
 if(p===4){
  if(/^mine[0-2]$/.test(id)&&!has(6)&&s.bodies[i])s.target=i;
  if(/^crew[pm][0-3]$/.test(id))shiftPoint(s.alloc,i,id[4]==='p'?1:-1)
 }
 if(p===5){
  if(/^launch[0-2]$/.test(id))launch(i);
  if(/^tug[0-2]$/.test(id))s.target=i;
  if(id==='lift'&&s.energy>=40&&s.cargo){s.energy-=40;move('cargo','made',min(s.cargo,span()/22n))}
 }
 if(p===6&&!has(9)){
  if(/^probe[pm][0-5]$/.test(id))shiftPoint(s.swarm,i,id[5]==='p'?1:-1);
  if(/^preset[0-2]$/.test(id)){
   s.swarm=[[5,2,1,2,0,2],[2,3,1,2,1,3],[1,1,3,3,1,3]][i].slice();
   if(seen('fleet')){s.swarm[1]++;s.swarm[4]++}s.used=0
  }
 }
 if(p===6&&id==='patch'&&s.energy>=45){s.energy-=45;s.damage=clip(s.damage-35);s.survey=clip(s.survey+285,10000)}
 if(p===7){
  if(/^shell[0-3]$/.test(id)&&s.shell[i]===0&&s.energy>=20){s.energy-=20;s.shell[i]=1;build(3,10n**32n)}
  if(/^strip[0-3]$/.test(id)&&s.shell[i]<2){s.shell[i]=2;s.target=i}
  if(/^beam[0-3]$/.test(id)&&s.shell[i]===2)s.target=i;
  if(id==='flare'&&s.energy>=55&&stripping()){s.energy-=55;s.boost+=9}
 }
 if(p===8){
  if(/^send[0-2]$/.test(id))dispatch(i);
  if(/^link[0-2]$/.test(id))s.target=i;
  if(id==='sync'&&s.energy>=30){s.energy-=30;s.drift=clip(s.drift-(trained(5)?60:28));s.lag=s.lag.map(v=>Math.max(0,v-5))}
 }
 if(p===9){
  if(id==='mode')s.mode=1-s.mode;
  if(id==='vent'&&s.cold>=15){s.heat=clip(s.heat-48);s.cold-=15}
  if(id==='radiate'&&s.energy>=40){s.energy-=40;s.cold+=12}
 }
 if(p===10&&id==='cut'+s.cut)recycle();
 if(p===10&&id==='readNames'&&s.cut<6&&s.card){
  s.echo=1;log('磁带最后两行：046，047。两人的下班时间均为空白。|Last tape entries: 046, 047. Both departure times blank.|テープ末尾の2行：046、047。ともに退勤時刻は空欄。','COM')
 }
}
