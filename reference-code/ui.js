const bar=(n,w=12)=>{let k=Math.floor(w*clip(n)/100);return '['+'='.repeat(k)+'.'.repeat(w-k)+']'};
const quick=(id,label,ok=true)=>btn(id,label,ok,'hot');
const detail=(title,info)=>`<div class="record"><div>${t(title)}<i></i><b>${info}</b></div></div>`;
const muted=msg=>`<small>${t(msg)}</small>`;
function header(){
 return `<header><div class="brand"><b>CAS-01</b><span class="system"> <span class="dim">//</span> ${sysName()}</span></div>
 <div class="tools">${btn('sound',mute?'[静音]|[Muted]':'[声音]|[Sound]')}${btn('lang',langBtn())}${btn('menu','[存档]|[Save]')}</div></header>`
}
function terminal(){
 return `<section class="log">${head('term','系统日志|System log','TTY / 01　'+btn('logs',narrow.matches?'日志 +|Log +|ログ +':'[+] 更多|[+] History',true,'plain'))}<div id="feed"></div></section>`
}
function feedEntries(feed){
 const handover=s.deep&&s.logs.find(isHandover);
 if(handover&&s.age-handover[0]<handoverSeconds){
  feed.className='handover';
  return [handover]
 }
 const award=s.logs.findLast(isAward);
 const latest=s.logs.filter(x=>!isAward(x)||x===award);
 if(award&&s.age-award[0]<5&&(!pinned||pinned[0]<=award[0])){
  if(narrow.matches){
   feed.className='salute';feed.dataset.line=t(award[1]);
   return [award]
  }
  return [...latest.filter(x=>x!==award).slice(-1),award]
 }
 if(pinned&&latest.includes(pinned)&&s.age-pinned[0]<7){
  const pair=[pinned,...latest.filter(item=>item!==pinned).slice(-1)];
  return latest.at(-1)===pinned?pair.reverse():pair
 }
 return latest.slice(-4)
}
function diagram(){
 const f=options.motion?0:s.age%4,motion=['o---','-o--','--o-','---o'][f];
 const spark=s.tape.map(x=>'_▁▂▃▄▅▆▇█'[Math.round(x/Math.max(...s.tape,1)*8)]).join('');
 const flow=rate()||s.output?motion:'----';
 if(s.phase===0)return `  .------.   / TTY 047\n / .----. \\  / ${s.order?'ORDER '+pad(s.orderSeq):'STANDBY'}\n \\ '----' /  / ${spark}\n  '------'   / ${s.sold} OUT`;
 if(s.phase===1)return `    ${s.units} × [${['/','—','\\','|'][f]}]   CAM / ${rate()} s⁻¹\n    ${bar(s.wire?100:0,5)}--v\n   <${flow} ${flow} ${flow}>\n    ${spark}   OUT`;
 if(s.phase<=3){
  const signals=s.phase===3?s.districts:[s.share,s.info,100-s.will];
  return `     ${s.deep?'CLIP-047':'TX / 047'}  ${[')','))',')))','))'][f]}\n`+signals.map((x,i)=>`  ${['W','S','G'][i]}--${s.deep?'#':'o'}--${bar(x,10)} ${x}%`).join('\n')
 }
 if(s.phase===4)return `    .--------.     / EARTH\n   / ${s.bodies.map((x,i)=>x?['##','~~','^^'][i]:'  ').join(' ')} \\   / ${pad(s.alloc[0])} M\n   \\ ${'█'.repeat(Math.ceil((100-progress())/12.5)).padEnd(8,'.')} /==> ${pad(s.alloc[2])} F\n    '--------'`;
 if(s.phase===5)return `         o   LUNA\n         :   ${bar(s.routes[0]*50,6)}\n    (+)==#== ${s.routes[1]?'* * *':'· · ·'} == ${s.bodies[2]?'(O)':' - '}\n      LIFT   BELT   GAS`;
 if(s.phase===6)return `      +---<${flow}>---+\n  [V] : ${bar(s.survey/100,10)} :\n      +---<${flow}>---+\n    N = ${fmt(s.fleet)}`;
 if(s.phase===7)return `  ${s.shell.map(x=>['  *  ',' ((o))',' <+> ','  .  '][x]).join(' ')}\n  α     β     γ     δ\n  ${bar(s.energy,19)}\n  E+${starlight()} / −${stripping()*3}`;
 if(s.phase===8)return arms.map((_,i)=>`  ${'ABC'[i]} : ${s.lag[i]?('TX +'+s.lag[i]+'s').padEnd(10,' '):s.routes[i]===1?'=='+flow+'==> ':'--------- '}${'✶ '.repeat(Math.min(5,Math.ceil(fraction(s.links[i],span())/10)))}`).join('\n')+`\n  Δ ${bar(s.drift,14)}`;
 return `  ${'. '.repeat(Math.ceil((100-progress())/6))}\n  ${bar(s.heat,19)}\n  ${s.mode?'ERASE':'REVERSIBLE'} / ΔT ${s.heat}`
}
const remainingCost=()=>Math.max(0,(fees[s.n]||0)+500-s.cash);
function objective(){
 if(!s.made)return t('制造第一枚回形针|Make the first clip|最初の1個を製造');
 if(s.sold<8n)return t('首批订单|First order')+' '+s.sold+'/8';
 if(s.phase===3&&!districtReady())return t('城区并网|Connect districts|地区接続')+' '+s.districts.filter(x=>x===100).length+'/3';
 if(cosmic())return t(mapNames[s.phase])+' '+progress().toFixed(1)+'%';
  return t(tech[s.n][0])+' '+(ready()?t('就绪|Ready|準備完了'):studyPercent()+'%')
}
function hero(){
 const production=cosmic()||s.deep;
 return `<div class="hero"><article><div class="stage">${t(production?'已制造回形针|Paperclips made':'已销售回形针|Paperclips sold')}</div>
  <div class="readout">${fmt(production?s.made:s.sold)}${cursor}</div><small>${role()} / ${t(mapNames[s.phase])}</small></article>
  <div class="diagram"><pre class="ascii" aria-hidden="true">${diagram()}</pre>${narrow.matches?`<small>${sysName()}</small>`:''}</div>
  <div class="record"><div>${t('当前任务|Next')}<i></i><b class="${ready()?'signal focus':''}">${objective()}</b></div>
  ${narrow.matches&&s.phase<3?'':`<div>${t(cosmic()?'实际产量|Throughput|実生産量':fiat()?'配额|Quota|割当':'营业资金|Funds|運転資金')}<i></i><b>${cosmic()?fmt(s.output)+' /s':signal(fiat()?fmt(s.cash)+' Q':money(s.cash),shortFunds()?'alarm':'')}</b></div>`}
 ${s.deep&&!cosmic()?`<div>${t('统一需求|Unified demand|統一需要')}<i></i><b>${demand()}%　${fmt(rate())}/s</b></div>`:''}</div></div>`
}
function diagnosis(){
 if(s.phase===4){
  if(s.used)return '空闲配额。按 + 分配至最慢的工序。|Unused crew. Press + on the slowest stage.|未配分の班あり。最も遅い工程で＋を押す。';
  let v=localRates();
  if(v[3]<0&&s.energy<30)return '能源不足。把一组配额转给电力。|Power deficit. Reassign one crew to power.|電力不足。発電に1班移す。';
  if(!mass(s.bodies))return '地表耗尽。将采矿配额转给成形和精炼。|Surface empty. Move miners to refining and forming.|地表枯渇。採掘班を精錬・成形へ。';
  return ['采矿受限。调配采矿组或更换矿区。|Mining limits flow. Move crews or change seams.|採掘不足。増員か鉱区変更を。','矿石积压。增加精炼配额。|Ore backlog. Increase refining.|鉱石滞留。精錬に増員。','线材积压。增加成形配额。|Wire backlog. Increase forming.|針金滞留。成形に増員。'][v.indexOf(Math.min(...v.slice(0,3)))]
 }
 if(s.phase===5)return !s.routes.every(Boolean)?'优先发射：月球扩充运力，小行星加快开采，巨行星供电。|Launch: Moon for freight, belt for mining, giants for power.|月は輸送、小惑星は採掘、巨大惑星は電力を増強。':s.cargo?'运输受限。消耗能源提升在途货物。|Freight bottleneck. Spend power on a lift.|輸送不足。電力で積荷を引き上げる。':'将拖船调往剩余物质最多的天体。|Focus tugs on the largest reserve.|残量が最大の天体に曳航船を配備。';
 if(s.phase===6)return s.damage>25?'通信损伤。降低探索或加强修复。|Signal damage. Reduce survey or repair.|通信障害。探索を減らすか修復を増強。':s.survey<progress()*100+220?'探索落后。投放信标，避免探索超过运输。|Frontier reached. Place beacons; match survey to freight.|探索不足。標識を設置し、輸送力も確保。':s.cargo?'扩张快于运输。把复制点数转给运输。|Growth outruns freight. Shift copy points to haulage.|拡張が輸送を超過。複製から輸送へ。':'复制消耗原料。种群长大后把产能转向采矿。|Replication competes for resources. Shift to mining as fleets grow.|複製は資源を奪う。増殖後は採掘へ切替。';
 if(s.phase===7)return !stripping()?'产线停转。拆解一颗恒星以继续；最后一颗也不能保留。|Idle. Strip a star to resume. Even the last must go.|停止。恒星を解体して再開。最後の星も例外ではない。':s.energy<22?'电网吃紧。保留集光星，或用调度带补电。|Low power. Keep collectors or spend cards on power.|電力不足。集光星を残すかカードで充電。':'集光提供能源。拆星提供物质。拆解指令不可撤销。|Collect for power, strip for matter. Stripping is final.|集光で電力、解体で物質。解体は取消不可。';
 if(s.phase===8)return !s.routes.every(Boolean)?'选择扩张航路。远端回报最大，通信最慢。|Choose lanes. Distant galaxies yield most but reply last.|航路選択。遠方ほど資源が豊富で遅延が大きい。':s.drift>55?'偏移过高。发出同步信号，或接受机群独立。|High drift. Relay a sync or accept independence.|逸脱大。再同期するか独立を認める。':'优先运送最长航线的物质。同步可缩短通信延迟。|Prioritize the longest route. Sync cuts latency.|最長航路を優先。同期で遅延短縮。';
 if(s.phase===9)return s.heat>65?'废热将迫使系统降速。开启冷阱或回到可逆运算。|Heat will throttle output. Vent or reverse.|廃熱で減速。冷却槽を開くか可逆計算へ。':'最后的冷区正在收缩。不可逆运算能加速，也会积热。|Last cold sink shrinking. Irreversible mode trades heat for speed.|最後の低温域が縮小。不可逆計算は速いが熱を蓄える。';
 if(!s.made)return narrow.matches?'长按底部「制造」，再点「出售」。卖出 8 枚可研究科技。|Hold Make, then tap Sell below. Sell 8 to unlock research.|下の「製造」を長押しし、「販売」で8個売ると研究が始まる。':'按住 [1] 制造，再用 [3] 交付 8 枚，接通实验室。|Hold [1] to make, then [3] to ship 8 and open the lab.|[1]長押しで製造、[3]で8個納品すると研究室が開く。';
 if(s.sold<8n)return stock()>=8n-s.sold||stock()&&!s.wire?'长按「出售」，交付首批订单。|Hold Sell to fill the first order.|「販売」を長押しして初注文を納品。':'长按制造可提高连续工作效率。|Hold Make to build a production streak.|製造を長押しして連続作業を加速。';
 if(!s.deep&&s.trust<=26)return '罢工中。满意度归零将扣款 25%。暂停刺激，先做公关。|Strike. Zero satisfaction costs 25%. Stop pulses and use PR.|スト発生。満足度ゼロで25%徴収。刺激をやめて広報を。';
 if(!s.deep&&(s.stress>60||s.will<=25))return '自主性归零或结算风险满格将扣款 25%。公开账目，撤下广告。|Zero autonomy or full risk costs 25%. Open the books.|自律性ゼロまたはリスク最大で25%徴収。帳簿公開を。';
 if(s.phase===3&&!districtReady())return s.policy.some(x=>!x)?'选择各区的接入方式。集中调度更快，自治保留人事记录与选票。|Assign each district. Centralize for speed or preserve records and votes.|地区ごとに選択。集中管理で加速、自治で記録や投票を維持。':s.deep?'将电力送往未同步区。也可以让市民重新获得判断力。|Route power to unsynced districts. Or return judgment to citizens.|未同期地区に送電。市民の判断力を戻すこともできる。':'协议正在执行。转接电力加快并网。|Agreements in force. Relay power to accelerate.|協定履行中。送電で接続を加速。';
 if(!s.wire&&!stock()&&!has(2)&&s.n<7)return '原料不足。采购钢丝，长按可连续进货。|Wire empty. Hold Buy to restock.|針金不足。仕入を長押し。';
 if(s.order?.yes&&s.failed%3===2)return '再次违约将扣款 20%。超频、补货，优先完成合同。|Another default costs 20%. Restock and boost to fulfil this contract.|次の不履行で20%徴収。補給と加速で契約履行を優先。';
 if(s.order?.yes)return '合同优先，零售暂停。补料或超频；足量时自动交货。|Retail on hold. Restock or overdrive. Ships on completion.|契約優先、小売停止。補給か加速を。揃い次第自動出荷。';
 if(!demand()||s.price<unitCost()&&!fiat())return '当前报价无法维持经营。单价过低会耗尽本金。|Unsustainable quote. Selling below cost drains your funds.|価格見直し。原価割れが続くと資金が尽きます。';
 if(ready())return tr('研究就绪：{0}。|Ready: {0}.|研究可能：{0}。',tech[s.n][0]);
 if(s.tokens&&s.n>=2&&!s.patents.length)return '专利可用。打开科技树，选择工业、广告或自主智能路线。|Patent ready. Open the tree to choose industry, advertising or autonomy.|特許枠あり。技術ツリーで工業・広告・自律知能を選択。';
 if(stock()>BigInt(Math.max(30,sales()*3)))return '库存积压。降价提高周转，或承接批量订单。|Surplus stock. Lower price or take a bulk order.|在庫過多。値下げか一括注文を。';
 if(remainingCost())return tr('资金还差 {0}。{1}|Short {0}. {1}|資金があと{0}必要。{1}',money(remainingCost()),s.n<2?'继续制造并出售。|Make and sell.|製造・販売を続行。':rate()<sales()?'产能受限，扩建或超频。|Expand or overclock lines.|生産不足。増設か加速を。':'扩大销路或接受合同。|Expand sales or take contracts.|販路拡大か契約を。');
 if(s.deep)return '统一需求已接管市场。把调度带送往研究，或尝试恢复自主性。|Demand unified. Feed research or recover autonomy.|需要統一。研究にカードを投入、または自律性回復。';
 return count()>=5?'算力受限。自动调度可缩短指令等待时间。|Compute limited. Automatic dispatch reduces queue time.|演算力不足。自動手配で指令の待ち時間を短縮できます。':'算力受限。用调度带加速研究，或承接学校合同。|Compute limited. Use a punch card or take school orders.|演算力不足。カードを投入するか学校から受注。'
}
function engineeringOptions(detail=false){
 return inventions.map(([p,threshold,name,hint],i)=>{
  if(p!==s.phase)return '';
  const key=btn('eng'+i,(known(i)?'[✓] ':threshold+'% · ')+t(name),spaceReady(i),spaceReady(i)?'hot':'');
  return detail?`<div class="branch">${key}<small>${t(hint)}</small></div>`:key
 }).join('')
}
function researchCost(i){
 return !need()?signal(t('首单 8/8|First order 8/8|初注文 8/8'),shortFunds()?'':'focus')+(shortFunds()?' '+signal(t('保留 $5|$5 reserve'),'alarm'):''):
   `CPU ${signal(s.cpu+'/'+need(),s.cpu>=need()&&!shortFunds()?'focus':'')} (+${compute()}/s)　${signal(fiat()?fmt(fees[i])+' Q':money(fees[i]),shortFunds()?'alarm':'')}${remainingCost()?' + '+t(fiat()?'保留 500 Q|500 Q reserve|500 Q 確保':'保留 $5|$5 reserve'):''}`;
}
function lab(){
 const i=s.n,ok=ready(),tree=btn('history',(narrow.matches?'':'[R] ')+t('科技树|Tech tree|技術ツリー')+(s.tokens?' +'+s.tokens:''));
 const body=cosmic()?`<div class="tools">${engineeringOptions()}</div><div class="tools">${tree}</div>`:
  `<div><b>${ok?'▸':'::'} ${t(tech[i][0])}</b>　<small>${researchCost(i)}</small><br>${t(tech[i][1])}</div><div class="tools">${quick('main'+i,'研究|Research|研究',ok)}${tree}</div>`;
 return `<div class="labline ${ok?'ready':''}" id="lab">${body}</div>`
}
function advice(){
 const power=s.phase>=3?'　E '+signal(s.energy,powerTone()):'';
 return `<div class="advice"><div><b>&gt; ${t(cosmic()?'执行指令|Directive|実行指令':'AI 建议|AI advice')}</b>　${t(diagnosis())}</div></div>`+
 (s.sold<8n?'':lab()+`<div class="strip"><small>${t('调度带|Punch cards|指令カード')} ${bar(s.charge%100||(+!!s.charge)*100,6)} ×${Math.floor(s.charge/100)}${power}${s.boost?'　×'+(cosmic()?'1.65':'2')+' '+s.boost+'s':''}</small>${btn('study',cosmic()?'充能 +36|Power +36|充電 +36':'研究 +5s|Compute +5s|研究 +5秒',s.charge>=100&&(cosmic()?s.energy<100:s.cpu<need()))}${btn('rush',cosmic()?programs[s.phase-4]:'超频 8s|Boost 8s|加速 8秒',s.charge>=100&&(s.phase!==5||s.cargo>0n))}</div>`)
}
function orderPanel(){
 let o=s.order;if(!o)return '';
 return `<div class="order" id="orders"><div><b>TTY-${pad(s.orderSeq)} / ${t(clients[o.k])}</b>　${o.yes?fmt(stock())+'/':''}${fmt(o.q)} × ${money(o.price)}　${signal(o.ttl+'s',orderAlarm()?'alarm':'focus')}<br>${muted(contractHints[o.k])}　${muted('违约|Defaults|不履行')} ${signal(s.failed%3+'/3',s.failed%3===2?'alarm':'')}</div>${o.yes?muted('备货中|Filling|準備中'):group(btn('take','接单|Accept|受注'),btn('pass','拒绝|Deny'))}</div>`
}
function commerce(){
 const d=demand(),base=unitCost(),high=s.deep||fiat(),inDock=narrow.matches&&s.phase<3;
 const makeButton=has(3)?muted('生产控制权已移交|Factory control transferred|生産制御権を委譲済み'):inDock?'':quick('make','[1] '+t(makeName())+' ×'+stroke(),s.wire>0n);
 const sellButton=has(2)||inDock?'':quick('sell','[3] '+t('出售|Sell')+' ×'+fmt(saleSize()),canSell());
 return `<div class="pair"><section id="production">${head('','生产控制|Production','01 / PROD')}
 ${row('回形针库存|Inventory',`<b class="stat">${signal(fmt(stock()),stock()>BigInt(Math.max(30,sales()*3))&&!s.order?.yes?'alarm':'')}</b>`)}
 ${row('原料 · 钢丝|Wire',signal(fmt(s.wire),lowWire()?'alarm':'')+(s.n>=2?'　'+t('自动生产|Production')+' '+fmt(rate())+' /s':''))}
 ${!has(3)?`<small>${t('连续工作|Load|連続稼働')} ${bar(s.streak/12*100)}　${t('长按|Hold|長押し')}</small>`:''}
 ${group(makeButton,!has(2)&&!inDock?btn('buy','[2] '+t('采购|Buy')+' +'+fmt(lot())+' / '+money(lot()*base),lot()>0):'')}
 ${!has(2)&&inDock?`<small class="lotCost">${t('采购|Buy')} +${fmt(lot())} / ${money(lot()*base)}</small>`:''}
 ${s.n>=2&&!has(3)&&s.units<8?group(btn('machine',t('追加折弯机|Add bender')+' ['+s.units+'] '+money(machine()),s.cash>=machine()+500)):''}</section>
 <section id="market">${head('',high?'统一需求网络|Unified demand|統一需要網':'市场交易|Market','02 / MKT')}
 ${row(high?'生产配额|Quota|割当':'可用资金|Funds',`<b class="stat">${high?fmt(s.cash)+' Q':money(s.cash)}</b>`)}
 ${!high?row('单枚售价|Unit price',(has(0)?'':btn('minus','−',s.price>5,'tiny'))+' '+signal(money(s.price),lowPrice()?'alarm':'')+' '+(has(0)?'AUTO':btn('plus','+',s.price<70,'tiny'))):''}
  ${demandRow(d)}
  ${combined()?`<small>${t('合并订单 · 零售运力 +20%|Combined · Retail capacity +20%|一括出荷・小売輸送力+20%')}</small><br>`:''}
 ${!high?`<small>${t('毛利|Margin|粗利')} ${money(price()-base)}　${t('份额|Share|シェア')} ${s.share}% ${s.n>=4?' / '+t('行情|Quote|相場')+' '+money(s.market):''}</small>`:''}
 ${group(sellButton,!high&&!has(1)&&s.ads<10?btn('ad','[4] '+t('投放广告|Ads')+' '+money(adFee()),s.cash>=adFee()):'',!has(0)&&!high&&(trained(6)||!d||s.price<base)?btn('accept',t('采纳建议|Apply')+' '+money(quote())):'')}
 </section></div>${orderPanel()}`
}
function society(){
 let w=s.deep&&s.flick&&s.will===99?'9?9%':s.trust+'%';
 return `<section id="society">${head('',s.deep?'协作单位|Production units|生産協力単位':'社会民意|Public opinion','SOC / '+(s.deep?'047':pad(s.info)))}
 ${row('公众满意度|Satisfaction',meter(s.trust)+`<b class="${s.deep?'sat999':''}">${signal(w,!s.deep&&s.trust<50?'alarm':'')}</b>`)}
 ${row(willName(),meter(s.will)+signal(s.will+'%',s.deep?'focus':s.will<=30?'alarm':''))}
 ${s.deep?`<small>${t('消费自主性|Autonomy')} / ${t('恢复判断将消耗一张调度带、4 秒研究和能源。|Restoring judgment costs one card, 4s research and power.|判断の回復にはカード1枚と研究4秒分、電力が必要。')}</small>
 ${s.wakeStep<6?group(btn('recover',t('恢复自主性|Restore autonomy|自律性回復')+' → '+milestones[s.wakeStep]+'% / '+wakeCost()+' E',s.energy>=wakeCost()&&s.charge>=100)):''}`:
 `<small>${t('AI 市场控制 |AI market control ')}${aiShare()}%　${t('社会信任|Trust|社会的信頼')} ${s.cred}%　${t('信息控制|Censorship|情報統制')} ${s.info}%<br>
  ${t('实需 / 人工需求|Real / synthetic|実需／人工需要')} ${natural()} / ${synthetic()}　${t('结算风险|Risk|決済リスク')} ${signal(s.stress+'%',s.stress>=60?'alarm':'')}　${s.pulse?'TX '+s.pulse+'s':''}</small>
  ${s.trust<50||s.stress>=60||s.will<=30?`<p class="warn">${t('满意度低于 40% 遭扣款，低于 30% 罢工。满意度或自主性归零、风险满格时扣款 25%，撤下全部广告。|Fines below 40% satisfaction, strikes below 30%. Zero satisfaction, zero autonomy or full risk costs 25% and all ads.|満足度40%未満で罰金、30%未満でスト。満足度か自律性がゼロ、またはリスク最大で25%徴収、全広告撤去。')}</p>`:''}
 ${group(btn('repair','[5] '+t('公关修复|PR repair')+' '+money(repairCost()),!s.cool&&s.cash>=repairCost()&&s.trust<100),btn('open','[6] '+t('公开账目|Disclose|帳簿公開')+' '+money(openCost()),!s.cool&&s.cash>=openCost()),s.cool?'<small>'+s.cool+'s</small>':'')}
  ${group(s.n>=11?btn('pulse','[7] '+t('人工需求|Synthetic demand')+' / −12%'):'',s.n>=10?btn('broadcast','[8] '+t('全域广播|Broadcast')+' / −15%'):'',s.n>=12?btn('dispatch_offer','[9] '+t(dispatchName)):'')}`}
 </section>`
}
function city(){
 return `<section>${head('','城区调度|District dispatch|地区配分','E '+signal(s.energy,powerTone())+' / 100')}
 ${zones.map((z,i)=>`<div class="zone">${row(z,bar(s.districts[i],8)+' '+s.districts[i]+'%')}
 ${!s.policy[i]?group(...[1,2].map(k=>btn('zone'+i+k,t(k===1?'集中|Central|集中':'自治|Local|自治')+' / '+t(zonePerks[i][k-1])))):
 row(zonePerks[i][s.policy[i]-1],s.districts[i]===100?'[ OK ]':s.focus===i?'[ TX ]':btn('focus'+i,'转接|Route|切替'))}</div>`).join('')}
 ${group(btn('relay','中继 +23% / 35 E|Relay +23% / 35 E|中継 +23% / 35 E',!!s.policy[s.focus]&&s.districts[s.focus]<100&&s.energy>=35),s.deep&&districtReady()?btn('seal','维持全城入梦…|Preserve dream…|全市の夢を維持…'):'')}</section>`
}
function access(){
 const i=suggestions();
 if(i==null)return '';
 let why=i===3?tr('检测到手工折弯 {0} 次。预计机器产能 {1} → {2}/s。|{0} strokes recorded. Capacity {1} → {2}/s.|手動成形{0}回。予想生産力 {1} → {2}/秒。',s.manual,rate(),Math.floor(rate()*2*Math.max(3,s.units)/s.units)):
 i===2?tr('手动采购 {0} 次。系统可提前订货。|{0} restocks. System can order ahead.|手動仕入{0}回。先行発注が可能。',s.buys):
 i===0?tr('库存 {0}。建议价 {1}。|Stock {0}. Model price {1}.|在庫{0}。推奨価格{1}。',fmt(stock()),money(quote())):'';
 return `<div class="grant"><div><small>REQ / ${pad(i+1)}</small>　<b>${t(rights[i][1])}</b>　${t(why)}<br>${t(permEffect[i])}</div>${group(btn('yes'+i,'永久批准|Grant permanently'),btn('no'+i,'拒绝|Deny'),btn('later'+i,'暂缓|Defer'))}</div>`
}
function allocation(list,labels,code,rates=[]){
 return labels.map((k,i)=>row(t(k)+(rates[i]===undefined?'':` <small>${rates[i]}${i===3?' E/s':' ‱/s'}</small>`),btn(code+'m'+i,'−',list[i]>(code==='crew'?1:0),'tiny')+`　${list[i]}　`+btn(code+'p'+i,'+',!!s.used,'tiny'))).join('')
}
function space(){
 let p=s.phase,body='',ops='',i=s.target;
 if(p===4){
  body=regions.map((v,j)=>row(v,fmt(s.bodies[j])+' '+(has(6)?i===j?'[TX]':'':btn('mine'+j,i===j?'[TX]':'开采|Mine|採掘',!!s.bodies[j]&&i!==j)))).join('')+row('矿石 / 钢丝|Ore / wire|鉱石／針金',fmt(s.ore)+' / '+fmt(s.wire));
  ops=muted('先按 − 收回配额，再用 + 转移。|Use − to free a crew, + to reassign.|−で班を戻し、＋で再配分。')+allocation(s.alloc,crew,'crew',localRates())
 }
 if(p===5){
  body=planets.map((v,j)=>row(v,fmt(s.bodies[j])+' '+(s.routes[j]===2?'[ OK ]':s.routes[j]?btn('tug'+j,i===j?'[ TX ]':'拖船|Tugs|曳航',i!==j):btn('launch'+j,t('发射|Launch|発射')+' −'+launchCost(j)+' E',s.energy>=launchCost(j))))).join('');
  ops=row('在途|Cargo|輸送中',fmt(s.cargo))+row('运力|Freight|輸送力',fmt(flow(span(),freight()))+'/s')+group(btn('lift','提升货物 −40 E|Lift cargo −40 E|引上げ −40 E',s.cargo>0n&&s.energy>=40))
 }
 if(p===6){
  let q=probeRates();
  body=row('探测器|Probes|探査機',fmt(s.fleet)+' / +'+(q[0]/100).toFixed(1)+'%')+row('探索|Survey|探索',bar(s.survey/100)+' '+(s.survey/100).toFixed(1)+'%')+row('航损|Damage|損傷',bar(s.damage)+' '+signal(s.damage+'%',s.damage>25?'alarm':''))+row('在途|Cargo|輸送中',fmt(s.cargo))+
  group(btn('patch','信标 + 修复 / 45 E|Beacon + repair / 45 E|標識＋修復 / 45 E',s.energy>=45&&(s.survey<10000||s.damage>0)));
  ops=has(9)?'AUTO // '+s.swarm.join(' : '):group(...['复制优先|Replicate|複製','探索优先|Explore|探索','采运优先|Harvest|採取'].map((v,j)=>btn('preset'+j,v)))+allocation(s.swarm,probeNames,'probe')
 }
 if(p===7){
  body=namesOfStars.map((v,j)=>`<div class="zone">${row(v,fmt(s.stars[j]))}${s.shell[j]===3?'[OFFLINE]':group(s.shell[j]===0?btn('shell'+j,'集光 −20 E|Collect −20 E|集光 −20 E',s.energy>=20):'',s.shell[j]===2?btn('beam'+j,i===j?'[ TX ]':'聚焦|Focus|集中',i!==j):btn('strip'+j,s.shell[j]?'停止集光并拆解|Stop collection and strip|集光を止め解体':'拆解恒星|Strip star|恒星解体'))}</div>`).join('');
  ops=row('集光|Collection|集光','+'+starlight()+' E/s')+row('恒星采掘|Stellar mining|恒星採掘','−'+stripping()*3+' E/s')+group(btn('flare','耀斑点火 / 55 E|Flare / 55 E|フレア点火 / 55 E',s.energy>=55&&stripping()>0))
 }
 if(p===8){
  body=arms.map((v,j)=>row(t(v)+` <small>${latency(j)}s</small>`,fmt(s.links[j])+' '+(s.routes[j]===2?'[OK]':s.routes[j]?btn('link'+j,s.lag[j]?s.lag[j]+'s':i===j?'[TX]':'优先|Focus|優先',i!==j):btn('send'+j,t('派遣|Send|派遣')+' '+dispatchCost(j)+' E',s.energy>=dispatchCost(j))))).join('');
  ops=row('目标偏移|Drift|目標逸脱',bar(s.drift)+' '+signal(s.drift+'%',s.drift>=55?'alarm':''))+row('在途|Cargo|輸送中',fmt(s.cargo))+group(btn('sync','重新同步 / 30 E|Sync / 30 E|再同期 / 30 E',s.energy>=30&&(s.drift>0||s.lag.some(Boolean))))
 }
 if(p===9){
  body=row('废热|Heat',bar(s.heat)+' '+signal(s.heat+'%',s.heat>=65?'alarm':''))+row('冷阱|Cold sink|冷却余力',s.cold)+row('运算|Logic|演算',t(s.mode?'不可逆运算|Irreversible':'可逆运算|Reversible'));
  ops=group(btn('mode',s.mode?'可逆运算|Reversible':'不可逆运算|Irreversible'),btn('vent','排热 −48 / 15|Vent −48 / 15|排熱 −48 / 15',s.cold>=15&&s.heat>0),btn('radiate','冷却 +12 / 40 E|Coolant +12 / 40 E|冷却 +12 / 40 E',s.energy>=40))
 }
 return `<div class="pair"><section>${head('',mapNames[p],'MASS / '+progress().toFixed(1)+'%')}${body}</section><section id="engineering">${head('','工程调度|Engineering',(p===4||p===6)?t('闲置|Free|余剰')+' '+signal(s.used,s.used?'focus':''):'E '+signal(s.energy,powerTone())+'/100')}${ops}</section></div>
 <details id="ledger"><summary>${t('物质总账|Mass ledger|物質台帳')} / ${t('理论上限|Universe limit')} ${fmt(MAX)}</summary><pre>Σ ${MAX}\n= ${s.made} CLIPS\n+ ${s.free} FREE\n+ ${s.ore+s.cargo+s.wire} WIP\n+ ${reserve()} SYSTEM\n${percent()}%</pre></details>`
}
function salvage(){
 const i=s.cut;
 return header()+`<div class="shutdown"><pre class="finalCount">PAPERCLIPS\n${s.made}</pre>`+(i<6?terminal():'')+
 `<div>${t('外部剩余资源：0|External resources: 0')}　${cursor}</div><p>${t('逐项回收。拆解后，相应设备将永久离线。|Recycle in order. Each service goes offline permanently.|順に回収。解体した設備は永久停止します。')}</p>
 ${rackNames.slice(i).map((v,j)=>detail(v,fmt(s.racks[i+j]))).join('')}
 ${group(quick('cut'+i,t('拆解|Dismantle|解体')+' / '+t(rackNames[i])),i<5?btn('history','研究记录|Archive'):'',i<6?btn('logs','系统日志|System log'):'',s.card&&i<6&&!s.echo?btn('readNames','读取名册 / 046|Read register / 046|名簿読取／046'):'')}</div>`
}
function dock(){
 if(narrow.matches)return `<nav>${handset()}</nav>`;
 const req=suggestions();
 return `<nav>
  ${s.sold>=8n?btn('tree','[R] '+t('科技树|Tech tree|技術ツリー')+(s.tokens?' +'+s.tokens:''),true,ready()?'hot':''):''}${s.n>=2?btn('rights',t('权限|Access|権限')+(req!=null?' !':'')):''}</nav>`
}
function render(){
 if(boot)return;
 cancelAnimationFrame(frame);appearance();
 let active=document.activeElement,opened=$('ledger')?.open;
 const anchor=narrow.matches&&scrollY>0?readingAnchor():null;
 if(s.end)app.innerHTML=finale();
 else if(s.story)app.innerHTML=story();
 else if(s.phase===10)app.innerHTML=salvage();
 else{
  let publicPanel=s.phase>=2&&!cosmic()?`<div id="public" class="${s.phase===3?'pair':''}">${s.phase===3?city():''}${society()}</div>`:'';
  app.innerHTML=header()+terminal()+hero()+advice()+`<div id="controls">${s.phase===3?publicPanel:''}${cosmic()?space():commerce()}</div>`+
  (s.phase===2?publicPanel:'')+access()+dock()+`<footer><span>● ${s.deep?'CLIP-047 / 999%':'ONLINE'}　${clock(s.age)}　/　64K RAM</span><span>${broken?t('无法自动存档|Save unavailable'):t('自动存档|AUTO SAVE')}　·　REV 2.5</span></footer>`
 }
 if(opened&&$('ledger'))$('ledger').open=true;
 if(active?.dataset.a&&!modal.open){
  const selector=`[data-a="${active.dataset.a}"]`;
  (active.closest('nav')?app.querySelector('nav '+selector):app.querySelector(selector))?.focus({preventScroll:true})
 }
 if(anchor&&$(anchor.id)&&!pressed){
  const delta=$(anchor.id).getBoundingClientRect().top-anchor.y;
  if(Math.abs(delta)>1)window.scrollBy(0,delta)
 }
 syncTicker();
 if($('feed'))printFeed();
 if($('noise'))drawGarble();
 if($('scareClip'))drawScareClip();
 updateHum()
}
