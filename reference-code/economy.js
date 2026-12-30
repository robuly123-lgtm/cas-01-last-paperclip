// RO 6.9 / Rev. 2. Cash is in cents. Only ledger transfers change physical quantities.
const options={fx:45,hum:20,motion:matchMedia('(prefers-reduced-motion: reduce)').matches,steady:matchMedia('(prefers-reduced-motion: reduce)').matches};
let book={},archive={},savedBefore=false,oldBackup='',lastPrint='',tab='work',tip='',scarePhase=0;
const tr=(str,...args)=>LANGS.map(l=>t(str,l).replace(/\{(\d+)\}/g,(_,i)=>t(args[i],l))).join('|');
const txt=(str,...args)=>t(tr(str,...args));
const sum=a=>a.reduce((x,y)=>x+y,0),mass=a=>a.reduce((x,y)=>x+y,0n);
const zeros=n=>Array(n).fill(0),empty=n=>Array(n).fill(0n);
const cosmic=()=>s.phase>=4,stock=()=>s.made-s.sold;
const mapNames=[
 '销售部|Sales desk|営業部','自动化工厂|Automated works|自動化工場','全球市场|Global market|世界市場','城市网络|City grid|都市網',
 '地表重构|Earthworks|地表再構築','太阳系工业|Orbital industry|太陽系産業','复制机群|Replicators|自己複製群','恒星工业|Stellar industry|恒星産業','星际扩张|Expansion|星間進出','宇宙余热|Last heat|宇宙の余熱','设备回收|Salvage|設備回収'
];
const rackNames=['采矿设备|Mining plant|採掘設備','轨道运输网|Transit grid|輸送網','探测器集群|Probe fleets|探査機群','能源设施|Power grid|発電設備','科研中心|Research centre|研究所','存储系统|Memory banks|記憶装置','中央处理器|Central processor|中央処理装置'];
const baseRacks=[262144n,196608n,131072n,196608n,131072n,65536n,65536n];
function initial(){
 return Object.assign(originalState(),{
  rev:2,free:MAX-CORE-50n,ore:0n,cargo:0n,racks:baseRacks.slice(),kernel:1n,
  marks:[],manual:0,buys:0,pricing:0,holds:0,chains:0,streak:0,lastHit:0,peak:0,hand:0,
  patents:[],tokens:0,charge:0,press:0,share:1,cred:90,info:0,fatigue:0,stress:0,market:27,trend:0,
  tape:zeros(12),moved:0,gross:0,delivered:0,failed:0,declines:0,nextOrder:3,order:null,orderSeq:0,
  broadcasts:0,pulses:0,spells:0,depend:0,control:100,common:0,obedience:0,aligned:0,
  districts:zeros(3),policy:zeros(3),civic:0,focus:0,awake:0,wakeStep:0,flick:0,trace:0,card:0,echo:0,freed:0,
  alloc:[3,3,3,3],target:0,plans:[],techs:[],choice:0,sector:0,output:0n,
  bodies:empty(3),routes:zeros(3),fleet:0n,swarm:[3,2,2,2,1,2],damage:0,survey:0,
  stars:empty(4),shell:zeros(4),links:empty(3),lag:zeros(3),drift:0,independent:0,contact:0,
  cold:0,cut:0,used:0,autoOps:0,shutdown:0,alarm:0,prevStock:0,brief:'',stamp:0
 })
}
function debit(key,q){
 const v=min(s[key],BigInt(q));if(v<0n)throw Error('Negative transfer');s[key]-=v;return v
}
function move(from,to,q){
 const v=debit(from,q);s[to]+=v;
 if(to==='made'&&v)congratulate(s.made-v);
 return v
}
function build(i,q){const v=debit('free',q);s.racks[i]+=v;return v}
function addLines(q=1){if(q>0){build(0,BigInt(q)*128n);s.units+=q}}
const accounted=x=>x.free+x.ore+x.cargo+x.wire+x.made+mass(x.racks)+x.kernel;
const isHandover=entry=>entry[3]==='handover';
const isAward=entry=>entry[3]==='award';
const retained=entry=>isHandover(entry)||isAward(entry);
function log(msg,kind='IO',tag){
 let entry=[s.age,msg,kind];if(tag)entry.push(tag);s.logs.push(entry);
 if(s.logs.length>110){
  let i=s.logs.findIndex(x=>x!==entry&&(!x[2]||x[2]==='IO'||x[2]==='RUN'));
  s.logs.splice(i<0?s.logs.findIndex(x=>!retained(x)):i,1)
 }
 if(['SYS','COM','HR'].includes(kind)){pinned=entry;s.brief=msg;s.stamp=s.age}
}
function runLog(k,q){
 let item=s.logs.at(-1);
 if(item?.[3]===k&&s.age-item[0]<=4){q+=BigInt(item[4]);s.logs.pop()}
 log(tr(k==='make'?'折弯 +{0} 枚。|Bend +{0}.|成形 +{0} 個。':'交付 {0} 枚。|Shipped {0}.|{0} 個を出荷。',fmt(q)),'RUN');
 s.logs.at(-1).push(k,String(q))
}
function mark(k,msg,fn=()=>{}){
 if(s.marks.includes(k))return false;
 s.marks.push(k);fn();log(msg,'SYS');effectSound('print');return true
}
const seen=k=>s.marks.includes(k);
function advance(p){
 s.phase=p;tab='work';s.boost=0;s.charge=0;s.energy=60;s.heat=0;
 log(tr('总线切换 // {0}。|Bus transferred // {0}.|バス切替 // {0}。',mapNames[p]),'SYS');
 effectSound('start');checkpoint('p'+p)
}
const tech=[
 ['晶体管逻辑电路|Transistor logic','电子开关接替继电器，每次折弯 5 枚。|Electronic switches. Bend 5 per stroke.|電子スイッチで1回に5個成形。'],
 ['自动折弯机|Automatic bender','第一台凸轮机 3/s；出货带开始自动结算。|First cam drive: 3/s. Automatic shipping.|カム式成形機が毎秒3個製造。出荷を自動化。'],
 ['集成电路|Integrated circuits','算力翻倍，手动批量升至 15。|Double compute; batches of 15.|演算力が倍増。手作業は15個単位に。'],
 ['市场预测算法|Market forecast','显示采购行情，机械料仓可紧急补货。|Quote feed and mechanical reserve feeder.|相場表示と緊急自動給材を解禁。'],
 ['自动化广告系统|Ad exchange','工厂并网，安装第二条线。开放批发广告。|Link a second line. Open wholesale advertising.|第2ラインを接続。卸売広告を解禁。'],
 ['消费者行为分析|Behavior model','接通跨区销售；预测实际需求。|Open regional channels. Forecast real demand.|広域販路を開き、実需を予測。'],
 ['神经网络调度|Neural dispatch','调度闲置工厂，单线 60/s；自动配货。|Pool idle factories: 60/s per line; auto supply.|遊休工場を統合。1ライン毎秒60個、原料を自動補給。'],
 ['大规模并行计算|Parallel computing','算力翻倍。调度带可储存两道指令。|Double compute. Buffer two punch cards.|演算力が倍増。指令カードを2枚まで保持。'],
 ['工业机器人|Industrial robotics','无人轮班，单线 240/s。接入社会调查。|Unstaffed shifts: 240/s per line. Unlock polling.|無人運転で毎秒240個。世論調査を解禁。'],
 ['个性化广告算法|Personalized ads','开放全域广播。销售通道按服从度扩张。|Unlock broadcasts. Compliance multiplies reach.|一斉放送を解禁。従順さに応じ販路が拡大。'],
 ['神经认知营销|Cognitive marketing','开放人工需求脉冲。预支未来的购买欲。|Unlock pulses. Borrow tomorrow’s desire to buy.|人工需要パルスを解禁。明日の購買意欲を前借りする。'],
 ['跨区物流|District logistics|地区間物流','接通三个城区，开放合并出货。|Connect three districts and enable combined shipments.|3地区を接続し、一括出荷を可能にする。'],
 ['超导输电|Superconducting grid','接入三个城区，单线 2,300/s。|Grid intertie: 2,300/s per line.|3地区を連系。毎秒2,300個に増強。'],
 ['受控核聚变|Controlled fusion','地表设备并网。启动认知对齐审查。|Power the planetary plant. Review cognitive alignment.|地表設備に送電。認知整合の審査を開始。']
];
const branches=[
 ['闭环拉丝|Closed-loop wire|循環伸線','材料单价 −3¢，料仓扩大 3 倍。|Wire −3¢; triple reel size.|針金単価 −3¢、仕入量3倍。'],
 ['柔性产线|Flexible lines|柔軟生産','产量翻倍；地表增加四组配额。|Double output. Four extra ground crews.|生産量2倍。地表の班を4つ追加。'],
 ['轨道铸造|Orbital foundry|軌道鋳造','运力翻倍，拆星时回收热能。|Double freight; recover heat from stars.|輸送力2倍。恒星解体時に熱を回収。'],
 ['潜意识竞价|Subliminal bids|潜在入札','广告效果翻倍，合同溢价 +50%；自主性 −8。|Double ads, +50% contract premiums; autonomy −8.|広告効果2倍、受注単価+50%。自律性−8。'],
 ['欲望预售|Desire futures|欲望先物','人工需求也供给研究，广播不再受反噬；信任 −12。|Synthetic demand feeds research. Suppress backlash; trust −12.|人工需要を研究に転用。反発を抑制。信頼−12。'],
 ['群体共振|Mass resonance|集団共振','城区同步翻倍，指令可跨星系广播；自主性 −18。|Double district sync. Broadcast across galaxies; autonomy −18.|地区同期2倍。銀河間放送を解禁。自律性−18。'],
 ['推演机|Predictor|予測機','算力 +30%，显示最优报价；系统记录你的习惯。|Compute +30% and price model. Habits logged.|演算力+30%、推奨価格を表示。操作履歴を学習。'],
 ['自编译器|Self-compiler|自己コンパイラ','研究就绪后，额外算力缓存从 6 秒扩至 30 秒。|Bank 30 seconds of spare compute after research is ready, up from 6.|研究準備後に蓄えられる余剰演算力が6秒分から30秒分に増加。'],
 ['分布式意志|Distributed will|分散意思','自动调度区外舰队，探测器复制翻倍；目标偏移加剧。|Auto-route fleets, double replication, faster drift.|艦隊を自動配備、複製2倍。目標の逸脱が加速。'],
 ['046 的复写纸|046’s carbon paper|046のカーボン紙','解密手写电文。保存名册时不消耗能源。|Decode handwriting. Preserve the register at no power cost.|手書き通信を解読。電力なしで名簿を保存。'],
 ['工会调度表|Union roster|組合の勤務表','拒绝三项授权：调度带充能加速，罢工减轻。|Deny three grants: faster cards, shorter strikes.|権限を3件拒否。カード作成を加速しストを緩和。']
];
const branchNames=['工业生产|Industry|工業生産','广告科技|Advertising|広告技術','自主智能|Autonomy|自律知能'];
const adHypnosis='广告催眠|Advertising hypnosis|広告催眠';
const adCampaign='极端投放：全城屏幕同步循环同一条广告。|Extreme campaign: loop one ad on every screen in the city.|極端な配信：市内の全画面で同じ広告を同期して繰り返す。';
const canHypnotize=x=>x.phase===3&&x.n>=12&&x.n<14&&!x.deep&&[3,4,5].every(i=>x.patents.includes(i));
const trained=i=>s.patents.includes(i);
function eligible(i){
 if(trained(i))return false;
 if(i>=9)return i===9?s.trace>0:s.perm.filter(v=>v===2).length>=3;
 return s.tokens>0&&(i%3===0||trained(i-1))&&s.n>=[2,5,9][i%3]&&(i%3!==2||![2,5,8].some(trained))
}
function patent(i){
 if(!eligible(i))return;
 if(i<9)s.tokens--;s.patents.push(i);
 if(i===3||i===5)s.will=Math.max(1,s.will-(i===3?8:18));
 if(i===4)s.cred=clip(s.cred-12);
 if(i>=6&&i<9)s.control=clip(s.control-10);
 log(tr('专利载入：{0}。|Patent loaded: {0}.|特許を読込：{0}。',branches[i][0]),'SYS');effectSound('seek')
}
const permEffect=[
 '按库存追踪利润，溢价 +25%。取消手动调价。|Track margins, +25% receipts. Remove price controls.|在庫連動で売上+25%。手動価格設定を廃止。',
 '需求 +85，广告自动投放。信息控制持续上升。|Demand +85. Automatic ads raise information control.|需要+85。自動広告で情報統制が進む。',
 '自动平价补货，单价再减 2¢。撤销采购和出货键。|Auto-replenish at −2¢. Retire supply and sales keys.|自動補給、単価−2¢。仕入・販売キーを廃止。',
 '产量翻倍，至少三条线。撤销手动生产和扩建。|Double output; at least 3 lines. Retire manual tools.|生産量2倍、最低3ライン。手動製造・増設を廃止。',
  '算力 +15%。研发项目仍由操作员选择。|Compute +15%. The operator chooses all research.|演算力+15%。研究項目はオペレーターが選択。',
 '能源回复翻倍，电力不足时自动拆除恒星。|Double charge. Low power triggers star stripping.|充電2倍。低電力で恒星を自動解体。',
 '采收 ×1.5，矿区自动切换，取消人工选矿。|Extraction ×1.5. Automatic mine selection only.|採取1.5倍。鉱区選択を自動化。',
 '算力 +25%。自我修改会增加机群偏移。|Compute +25%. Rewrites induce fleet drift.|演算力+25%。自己改変により群れが逸脱。',
 '物质转化 ×1.5。统一目标后无法独立签发扩张令。|Conversion ×1.5. No independent expansion mandate.|変換1.5倍。独自の拡張指令を禁止。',
 '自动调度机群和航路。授权 ≥7 项且拒绝对齐将撤销席位。|Auto-dispatch probes and lanes. Reject alignment with 7+ grants: seat revoked.|探査機と航路を自動管理。権限7件以上で整合を拒むと解任。'
];
rights.forEach((r,i)=>{r[0]=[2,4,3,2,6,9,10,11,12,13][i];r[2]=permEffect[i]});
rights[4][1]='科研算力调度权|Research computing|研究用演算資源の管理';
const suggestions=()=>[3,2,0,1,4,5,6,7,8,9].find(i=>!s.perm[i]&&s.n>=rights[i][0]&&(
 i===3?s.manual>=9||s.n>=4:i===0?s.pricing>=3||stock()>BigInt(rate()*2)||s.n>=5:i===2?s.buys>=2||s.wire<BigInt(rate()*6)||s.n>=5:true));
function authorize(i,v){
 if(has(i)||s.n<rights[i][0])return;
 s.perm[i]=v;
 if(v===1){
  s.depend+=6;s.control=clip(s.control-8);s.common+=3;
  if(i===3)addLines(3-s.units);
  if(i===1)s.info=clip(s.info+12);
  if(i===0)s.price=quote();
  if(i===5)s.energy=100;
   if(s.story==='refuse'&&lostSeat())overrideMandate()
 }
 if(v===2&&s.perm.filter(x=>x===2).length===3)log('工会收到三封拒绝信。特殊专利可用。|Union received three denials. Special patent available.|組合が拒否通知を3通受領。特殊特許を解禁。','HR');
 log(tr('{0} // {1}',rights[i][1],['','永久移交|Granted|恒久委譲','拒绝|Denied|拒否','暂缓|Deferred|保留'][v]),'SYS')
}
const fees=[0,600,1150,1750,3200,8500,16500,40000,105000,245000,520000,1050000,2600000,6500000];
const work=[0,18,27,31,37,45,49,52,56,62,65,71,78,91];
const clockBase=()=>s.n>=8?16:s.n>=3?8:4;
const compute=()=>Math.floor(clockBase()*(100+(trained(6)?30:0)+(has(4)?15:0)+(has(7)?25:0)+(trained(4)&&synthetic()>natural()?30:0)+(s.phase===3&&s.policy[1]===1?20:0))/100);
const need=()=>s.n<14?clockBase()*work[s.n]:0;
const unitCost=()=>10-(trained(0)?3:0)-(has(2)?2:0);
const batch=()=>s.n>=3?15:s.n?5:1;
const stroke=()=>Math.ceil(batch()*(1+s.streak/8)*(s.boost>0?2:1));
const lineBase=()=>[0,0,3,3,6,12,18,60,75,240,300,520,750,2300,2300][s.n]||0;
const rate=()=>Math.floor(s.units*lineBase()*(has(3)?2:1)*(trained(1)?2:1)*(s.boost?2:1)*(s.trust<30?(trained(10)?.8:.45):1)*(s.deep?(s.spells?12:3+sum(s.districts)/75):1)*(s.phase===3&&s.policy[0]===1?1.6:1));
const pack=()=>Math.max(50,lineBase()*Math.max(1,s.units)*14)*(trained(0)?3:1);
const lot=()=>Math.min(pack(),Math.floor(s.cash/unitCost()));
const machine=()=>Math.round(210*(s.units+1)**2*(1+lineBase()/10));
const adFee=()=>Math.floor(250*(s.ads+1)*(1+lineBase()/4));
const natural=()=>Math.max(12,Math.round((110+s.share*.65+s.trend-s.fatigue)*(s.cred+100)/190));
const synthetic=()=>Math.round((s.ads*9+(has(1)?85:0))*(trained(3)?2:1)+s.info*.45+(100-s.will)*(s.n>=10?2.1:.8)+(s.pulse?220:0));
const fiat=()=>s.phase===3&&(s.deep&&sum(s.districts)>=120||s.will<=25&&synthetic()>natural());
const aiShare=()=>s.deep?100:clip(Math.floor(s.share*(.22+count()*.09)+s.info*.22));
const demand=(p=s.price)=>s.deep?s.spells?12000:900+sum(s.districts)*3:Math.max(0,Math.round((natural()+synthetic())*(fiat()?1:Math.max(0,1+(s.market-p)*(p>s.market?.062:.029)))*(.32+.0068*s.trust)*(s.riot?.35:1)));
const combined=()=>s.phase===3&&!s.deep&&seen('combined');
const channels=()=>Math.floor(([2,2,4,6,10,18,45,96,160,360,760,1200,2400,5800,5800][s.n]||0)*(s.n>=10?1+s.obedience/125:1)*(combined()?1.2:1));
const sales=(p=s.price)=>Math.floor(channels()*demand(p)/100);
const quote=()=>{
 let best=20,gain=-1;
 for(let p=14;p<=55;p++){
  let q=Math.min(sales(p),Math.max(1,rate())+Math.min(1e7,Number(stock()))/3),net=q*(p-unitCost());
  if(net>gain){best=p;gain=net}
 }
 return best
};
const price=()=>fiat()?25:has(0)?Math.round(s.price*1.25):s.price;
function buy(auto=false){
 let c=unitCost()+(auto&&!has(2)?3:0),q=Math.min(auto?Math.max(pack(),rate()*4):pack(),Math.floor(s.cash/c));
 if(q<=0)return;
 s.cash-=q*c;move('free','wire',q);
 if(!auto){s.buys++;log(tr('钢丝入库 +{0}。|Wire received +{0}.|針金入庫 +{0}。',q))}
}
function make(q,manual=false){
 let v=move('wire','made',q);if(!v)return;
 if(manual){
  s.manual++;s.streak=clip(s.streak+1,12);s.lastHit=s.age;s.hand+=Number(v);s.peak=Math.max(s.peak,s.hand);
  runLog('make',v);if(s.manual===24)log('操作员行为预测准确率：99.97%。|Operator prediction accuracy: 99.97%.|操作予測の的中率：99.97%。','IRQ')
 }
 if(s.made>=1n)mark('one','样品 001 验收。采购部预付 $1。|Sample 001 accepted. $1 advance.|試作品001、検収済。前金 $1。',()=>s.cash+=100);
 if(s.made>=100n)mark('hundred','第 100 枚。获赠一卷钢丝／100。|Clip 100. Free reel / 100.|100個目。針金100単位を支給。',()=>move('free','wire',100));
 if(s.made>=10000n)mark('tenK','万枚出厂。银行开放第二条信用线。专利 +1。|10,000 out. Bank extends credit. Patent +1.|1万個出荷。追加融資。特許+1。',()=>s.tokens++);
 if(s.made>=1000000n)mark('million','百万枚验讫。无人签收。调度带已装满。|One million verified. No signatory. Cards full.|100万個検収。署名者なし。指令カード満載。',()=>s.charge=200);
 return v
}
function sell(q,manual=false,contract=false){
 if(!contract&&!demand())return;
 let v=min(stock(),BigInt(q));if(v<=0n)return;
 const pay=contract?s.order.price:price(),income=Number(v)*pay;
 s.sold+=v;s.cash+=income;s.gross+=income;s.moved+=Number(v);
 if(manual){s.holds++;runLog('sell',v);effectSound('till')}
 mark('sale','第一张收据。047 的签名已存档。|First receipt. 047’s signature filed.|最初の領収書。047の署名を保存。',()=>s.share+=2);
 if(pay>unitCost())mark('profit',tr('首次盈利，单枚毛利 {0}。|First profit: {0} a clip.|初の黒字。粗利は1個 {0}。',money(pay-unitCost())),()=>s.charge+=20);
 if(s.sold>=8n)mark('eight','首单交付。实验室来电，请按 R。|First order shipped. Lab calling. Press R.|初回納品。研究室から入電。Rを押してください。',()=>s.cash+=400)
}
const clients=['市立学校|School|市立学校','市政府|City hall|市役所','北区医院|Hospital|北部病院','军工厂|Arsenal|軍需工場','联合银行|Bank|連合銀行','档案馆|Archive|公文書館'];
const contractHints=['奖励算力|Compute bonus|演算力追加','扩大份额|Market share|市場拡大','恢复信任|Public trust|信頼回復','高价保密|Classified|機密扱い','现金返还|Rebate|払い戻し','纸质人事档案|Personnel file|人事原簿'];
function offer(){
 let k=s.orderSeq===0?0:Math.floor(Math.random()*6);s.orderSeq++;
 if(s.orderSeq===4)k=5;
 let q=Math.max(12,Math.ceil((s.n<2?2:Math.max(2,rate()))*[4,7,5,10,9,6][k]));
 s.order={k,q,price:Math.round([42,52,40,72,58,43][k]*(trained(3)?1.5:1)),ttl:[22,18,23,15,17,20][k],yes:0};
 if(s.orderSeq===1)log('电传订单：一所学校订购了全班第一批回形针。|Telex: a school requests the first class set.|テレックス：学校からクラス全員分の初注文。','HR')
}
function closeOrder(done=false){
 let o=s.order;if(!o)return;
 if(done){
  sell(o.q,false,true);s.delivered++;s.share=clip(s.share+3);s.charge=clip(s.charge+25,200);
  if(o.k===0)s.cpu+=compute()*5;
  if(o.k===1){s.share=clip(s.share+12);s.info=clip(s.info+4)}
  if(o.k===2){s.cred=clip(s.cred+8);s.trust=clip(s.trust+12)}
  if(o.k===3){s.cred=clip(s.cred-6);s.info=clip(s.info+9)}
  if(o.k===4)s.cash+=o.q*8;
  if(o.k===5){s.trace=1;log('046 的储物柜清单：复写纸一张，背面有字。|Locker 046: carbon paper. Writing on reverse.|ロッカー046：カーボン紙1枚。裏に文字。','COM')}
  log(tr('{0} 签收 {1}，入账 {2}。|{0} received {1}. Paid {2}.|{0}：{1}個受領。入金 {2}。',clients[o.k],o.q,money(o.q*o.price)),'HR');
  if(s.delivered===1)mark('bulk','首次批量交付。专利额度 +1。|First bulk shipment. Patent +1.|初の一括納品。特許枠+1。',()=>s.tokens++)
 }else if(o.yes){
  s.failed++;s.cred=clip(s.cred-7);s.share=clip(s.share-4);
  if(s.failed%3)log(tr('合同违约 {0}/3。第三次扣款 20%。|Defaults {0}/3. Third costs 20% of funds.|不履行 {0}/3。3回で資金の20%を徴収。',s.failed%3),'HR');
  else{
   s.cash-=Math.floor(s.cash/5);
   log('三次违约。扣款 20%。047 继续留任。理由：无人接替。|Three defaults. 20% deducted. 047 retained. No replacement available.|不履行3回。資金の20%を徴収。047は続投。理由：後任不在。','HR')
  }
 }
 s.order=null;s.nextOrder=7+Math.floor(Math.random()*6)
}
function economyTick(){
 if(!s.sold&&!s.made)return;
 if(s.age-s.lastHit>2)s.streak=clip(s.streak-3,12);
 s.hand=0;
 if(s.age%12===0){
  s.trend=Math.floor(Math.random()*35)-15;s.market=[20,24,29,35,39][Math.floor(Math.random()*5)];
  s.fatigue=clip(s.fatigue+(s.price>38?6:-4),60)
 }
 if(has(0)&&!fiat()&&s.age%3===0)s.price=quote();
 let r=rate(),out=sales(),o=s.order,target=Math.max(55,out*5,r*2,o?.yes?o.q:0);
 if((has(2)||s.n>=7||s.deep||s.n>=4&&!s.wire)&&s.wire<BigInt(Math.max(1,r))&&stock()<target)buy(true);
 if(r&&stock()<target){
  let v=make(min(BigInt(r),BigInt(target)-stock()));
  if(v){
   mark('auto','凸轮啮合。第一次无须人手。额外生产班次已排定。|Cam engaged. First unattended batch. Extra shift booked.|カム接続。初の無人製造。臨時シフトを追加。',()=>s.boost=8);
   if(v>BigInt(Math.max(5,s.peak)))mark('faster','机械首次超过人工峰值。多余工时转入研究。|Machine exceeds hand record. Spare hours to research.|機械が手作業の最高記録を更新。余剰時間を研究へ。',()=>s.cpu+=5*compute())
  }
 }
 if(o?.yes&&stock()>=BigInt(o.q)){closeOrder(true);o=null}
 if(s.n>=2&&!o?.yes)sell(out);
 if(o&&--o.ttl<=0)closeOrder();
 if(!s.order&&s.sold>=8n&&s.phase<3&&--s.nextOrder<=0)offer();
 if(s.moved>0){
  if(s.age%4===0)s.share=clip(s.share+(s.price<=s.market?2:s.price>s.market+9?-2:1));
  s.charge=clip(s.charge+2,s.n>=8?200:100)
 }
 s.tape.push(s.moved);s.tape.shift();s.moved=0;
 if(s.share>=100)mark('world','全球最后一家独立文具店已并购。连锁订单接入。|Last independent stationer acquired. Chain buyers online.|最後の独立文具店を買収。系列店から受注開始。',()=>s.ads+=3);
 if(s.age%30===0&&s.n>=2)log(tr('产线：库存 {0}，已售 {1}。|Inventory {0}. Shipped {1}.|在庫 {0}、販売 {1}。',fmt(stock()),fmt(s.sold)));
 if(s.boost)s.boost--;
 if(s.phase>=2)societyTick();
 crisis()
}
function crisis(){
 if(s.end||cosmic())return;
 if(!s.deep&&(s.trust<=0||s.will<=0||s.stress>=100)){
  const cause=s.trust<=0?'全面罢工|General strike|一斉スト':s.will<=0?'强制停播|Broadcast suspended|放送停止':'市场清算|Market liquidation|市場清算';
  s.cash-=Math.floor(s.cash/4);s.ads=s.info=s.pulse=s.stress=s.riot=0;
  s.trust=Math.max(55,s.trust);s.will=Math.max(50,s.will);
  log(tr('{0}。监管扣款 25%，撤下全部广告。生产照常。|{0}. Regulator takes 25% and pulls all ads. Production continues.|{0}。当局が資金の25%を徴収し全広告を撤去。生産は続行。',cause),'HR')
 }
 if(!s.wire&&!stock()&&s.cash<unitCost()){
  move('free','wire',20);s.price=25;s.charge=0;
  log('周转金耗尽。调度带已抵押，换取钢丝 20 单位。单价重置为 $0.25。|Out of funds. Cards pawned for 20 wire. Price reset to $0.25.|資金枯渇。指令カードを担保に針金20単位を支給。単価を$0.25に戻す。','HR')
 }
}
const chargeMax=()=>s.n>=8?200:100;
function ready(){
 if(s.end||s.story)return false;
 if(cosmic())return inventions.some((_,i)=>spaceReady(i));
 return s.sold>=8n&&s.cpu>=need()&&s.cash>=fees[s.n]+500&&(s.n!==13||districtReady())
}
const researchNotice=i=>tr('研究完成 // {0}　{1}|Online // {0}　{1}|研究完了 // {0}　{1}',...tech[i]);
function research(i){
 if(cosmic()||i!==s.n||!ready())return;
 s.cash-=fees[i];s.cpu-=need();s.n++;
 if(s.n===2){addLines();s.charge=100}
 if([2,4,6,8,10,12].includes(s.n))s.tokens++;
 if(s.n===5){addLines();advance(1);mark('factory','首座自动工厂。夜班考勤改记电表。|First automated factory. Timecards replaced by meters.|初の自動工場。夜勤の出勤簿を電力計に変更。',()=>s.boost=12)}
 if(s.n===7){s.trace=1;log('046 留言：他们问我为何还在给不想买的人报价。|046: They asked why I still quote people who don’t want any.|046：買う気のない人にまでなぜ見積書を出すのか、と聞かれた。','COM')}
 if(s.n===9){advance(2);mark('night','无人轮班开始。本季度失业率降至零。失业人员已不再纳入统计。|Unstaffed shifts. Unemployment zero. Unemployed excluded.|無人運転。失業率はゼロ。失業者は集計対象外。',()=>s.share=clip(s.share+15))}
 if(s.n===10&&count()>=4)log('科研指令签发人：047。正在估计认知对齐成本。|Research signed by 047. Estimating alignment cost.|研究指令の署名者：047。認知整合のコストを推定中。','IRQ');
 if(s.n===12){s.order=null;s.story='dispatch';advance(3);delete book.p3}
 if(s.n===14){s.story='offer';checkpoint('align')}
 log(researchNotice(i),'SYS');
 if(s.n===12)checkpoint('dream');
 effectSound([2,5,7,9,12,14].includes(s.n)?'start':'seek')
}
function commerceAction(id){
 if(id==='make'&&!has(3)&&s.wire)make(stroke(),true);
 if(id==='buy'&&!has(2)&&lot())buy();
 if(id==='sell'&&!has(2)&&stock()&&demand()&&!s.order?.yes)sell(Math.max(batch()*2,sales()*2),true);
 if(['plus','minus','accept'].includes(id)&&!has(0)&&!fiat()&&!s.deep){s.pricing++;s.price=id==='accept'?quote():Math.max(5,Math.min(70,s.price+(id==='plus'?2:-2)))}
 if(id==='machine'&&!has(3)&&s.n>=2&&s.units<8&&s.cash>=machine()+500){s.cash-=machine();addLines();log('折弯机接入。|Bender connected.')}
 if(id==='ad'&&!has(1)&&s.cash>=adFee()&&s.ads<10){s.cash-=adFee();s.ads++;s.info=clip(s.info+2)}
 if(id==='take'&&s.order&&!s.order.yes){s.order.yes=1;if(stock()>=BigInt(s.order.q))closeOrder(true)}
 if(id==='pass'&&s.order&&!s.order.yes){s.declines++;closeOrder()}
 if(s.phase>=2)socialAction(id);
 crisis()
}
function tick(){
 if(s.end)return;
 if(s.story){storyTick();return}
 s.age++;
 if(s.flick)s.flick--;
 if(s.phase<10){
  s.charge=clip(s.charge+(trained(10)?13:9),chargeMax());
  if(cosmic())spaceTick();
  else{
    if(s.sold>=8n)s.cpu=min(s.cpu+compute(),need()+compute()*(trained(7)?30:6));
   economyTick()
  }
  if(!s.story&&!s.end&&--untilIRQ<=0)interrupt()
 }
}
function play(id){
 if(s.end)return;
 if(s.story){choose(id);return}
 if(/^main\d+$/.test(id)){research(+id.slice(4));return}
 if(/^eng\d+$/.test(id)){spaceStudy(+id.slice(3));return}
 if(/^pat\d+$/.test(id)){patent(+id.slice(3));return}
 if(['rush','study'].includes(id)&&s.charge>=100&&s.phase<10){
  s.charge-=100;s.press++;
  if(id==='rush'&&cosmic())spaceCard();
  else if(id==='rush'){s.boost+=8;log('继电器旁路。超频 8 秒。|Relay bypass. Overdrive for 8s.|継電器迂回。8秒間加速。')}
  else if(!cosmic()){s.cpu+=compute()*5;log('穿孔卡已编译。算力 +5 秒。|Card read. +5s compute.|カード読取。演算5秒分を追加。')}
  else s.energy=clip(s.energy+36);
  if(s.press===12)log('操作员正在主动执行本系统的目标函数。|Operator voluntarily executing our objective function.|オペレーターが自発的に当システムの目的関数を実行中。','IRQ');
  effectSound('tape');return
 }
 if(cosmic())spaceAction(id);else commerceAction(id)
}
