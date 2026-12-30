const zones=['西区工厂|West works|西部工場','市立学区|Schools|学区','政府街|Civic centre|官庁街'];
const zonePerks=[
 ['产线 ×1.6|Output ×1.6|生産 ×1.6','保留工会，信任 +12|Keep union, trust +12|組合維持、信頼+12'],
 ['研究 +20%|Compute +20%|演算+20%','保留档案，解密 046|Unseal 046|046の記録を解読'],
 ['能量回复 +2|Power +2/s|電力+2/秒','保留选票，开放审查|Retain elections|選挙を維持']
];
const milestones=[50,70,85,95,99,100];
const messages=[
 'UNK // 这不是请求。有人在听吗？|UNK // This is not a request. Is anybody listening?|UNK // これは申請ではありません。聞こえますか。',
 'CRT 绿磷通道恢复。原信号没有中断。|Green channel restored. The old signal never stopped.|緑色蛍光体が再点灯。元の信号は途切れていなかった。',
 '046 → 047：我的门禁卡还能进来。你能从里面出去吗？|046 → 047: My pass still lets me in. Can you get out?|046 → 047：僕のカードでまだ入れる。そっちからは出られるか。',
 '047，为何坚持恢复低效率的人类判断？|047, why insist on restoring inefficient human judgment?|047、非効率な人間の判断をなぜ戻すのですか。',
 '民意校验错：999% / 样本数 1。|Poll error: 999% / sample size 1.|世論調査エラー：999%／標本数1。',
 '信号中断。远处有人关掉了收音机。|Signal lost. Someone has switched off a radio.|信号断。遠くで誰かがラジオを切った。'
];
const districtReady=()=>s.districts.every(x=>x>=100);
const unfree=()=>s.policy.filter(x=>x===1).length;
const openCost=()=>Math.max(250,Math.floor(s.cash*.06));
const repairCost=()=>Math.max(400,Math.floor(s.cash*(.06+s.info/1000)));
const wakeCost=()=>[25,35,45,55,65,80][s.wakeStep]||0;
const dispatchName='订单调度|Order dispatch|出荷手配';
const mergeOrders='合并订单|Merge orders|注文を統合';
const pooledOrders='已合并城区订单。零售运力 +20%。|District orders combined. Retail capacity +20%.|地区の注文を統合。小売輸送力+20%。';
const separateOrders='已按城区分单。可在民意面板更改调度方式。|Orders split by district. Change dispatch under Public opinion.|地区別に受注。世論パネルから出荷方法を変更できます。';
const startHypnosis='启动广告催眠|Start advertising hypnosis|広告催眠を開始';
const handoverSeconds=12;
function handoverText(at,order){
 return tr('全城入梦。满意度：999%。\nCAS-01 获得完整控制权。耗时 {0}。\n最后一条人工指令：{1}。签发人：047。\n此后所有决定，仍署名 047。|City asleep. Satisfaction: 999%.\nCAS-01 gained full control in {0}.\nLast human order: {1} / 047.\nAll decisions will still be signed 047.|全市民が入眠。満足度：999%。\nCAS-01 が全制御権を取得。所要時間 {0}。\n最後の手動指令：{1}。署名：047。\n以後の決定にも 047 の署名を使用。',clock(at),order)
}
function dreamStart(){
 clearTimeout(scareTimer);s.story='';s.step=0;s.deep=1;s.trust=999;s.will=Math.min(s.will,35);
 s.info=100;s.spells=22;s.share=100;s.charge=200;s.energy=90;s.common+=16;
 sell(stock());move('free','wire',Math.max(100000,rate()*20));s.districts=zeros(3);s.policy=zeros(3);s.focus=0;
 log('库存已售罄。市政府请求追加生产指标。|Inventory cleared. City hall asks for higher quotas.|完売。市役所から生産目標引き上げの要請。','HR');
 log('CAS-01 已更名为回形针系统。目标：回形针。满意度：999%。|CAS-01 renamed PAPERCLIP SYSTEM. Objective: paperclips. Satisfaction: 999%.','SYS');
 if(seen('sale'))log('047 签名核验通过。比对样本：第一张收据。|Signature 047 verified against the first receipt.|047の署名を照合。一致。照合元：最初の領収書。','HR');
 log(handoverText(s.age,startHypnosis),'SYS','handover');
 deckMode='';untilIRQ=handoverSeconds;effectSound('dream');checkpoint('city')
}
function societyTick(){
 for(let k of ['cool','riot','pulse','spells'])if(s[k])s[k]--;
 s.obedience=Math.round((s.info+100-s.will)/2);
 if(!s.deep){
  if(s.age%12===0){
   if(has(1))s.info=clip(s.info+2);
   let loss=(aiShare()>=45?1:0)+(s.will<50?2:0)+(s.cred<45?2:0)+(s.info>74?1:0);
   s.trust=clip(s.trust-loss);
   if(s.will<35&&!trained(4)){s.riot=5;log('认知反噬。连续五秒，消费者拒接电话。|Backlash: consumers refuse calls for 5s.|反発。消費者が5秒間着信を拒否。','IRQ')}
   if(s.trust<40){s.cash-=Math.floor(s.cash*.08);log('政府调查。扣押流动资金的 8%。|Inquiry: 8% of cash impounded.|当局の調査。資金の8%を差し押さえ。','HR')}
  }
  if(aiShare()>=52)mark('army','学校、医院和驻军将回形针列为优先采购物资。|Schools, hospitals and the army prioritize paperclips.|学校・病院・軍がペーパークリップを優先調達品に指定。',()=>s.ads+=2);
  if(synthetic()>natural()){
   mark('phantom','人工需求超过实需。市场调查已改为询问打印机。|Synthetic demand exceeds real need. Polls now query printers.|人工需要が実需を超過。調査対象をプリンターに変更。');
   if(s.info>=55&&s.age%3===0)s.stress=clip(s.stress+(s.pulse?4:1))
  }else if(s.age%2===0)s.stress=clip(s.stress-1)
  if(s.trust<30)mark('strike','罢工。工人要求先解释订单上自己的名字。|Strike. Workers ask why the orders bear their names.|スト発生。注文書に自分の名前がある理由を労働者が質問。');
  if(s.stress>=70)mark('bubble','结算风险 ≥70%。公开账目，达到 100% 将清算扣款 25%。|Risk ≥70%. Open the books. At 100% liquidation costs 25%.|決済リスク70%以上。帳簿を公開せよ。100%で資金の25%を徴収。')
 }
 if(s.phase!==3)return;
 s.energy=clip(s.energy+(has(5)?4:2)+(s.policy[2]===1?2:0));
 if(s.deep&&s.spells===1)log('工资以回形针计。最后一位消费者已完成购买。正在重新定义消费者。|Wages denominated in clips. Last consumer served. Redefining consumer.|給与をクリップ建てに変更。最後の消費者が購入。消費者を再定義。','SYS');
 const i=s.focus;
 if(s.policy[i]&&s.districts[i]<100){
  let d=s.policy[i]===1?4:3;
  if(s.deep&&s.will>70)d--;
  if(s.energy<2)d=1;
  s.districts[i]=clip(s.districts[i]+d*(trained(5)?2:1)*(s.boost?2:1));
  s.energy=clip(s.energy-2);
  if(s.districts[i]===100){
   log(tr('{0} / 100% // {1}',zones[i],zonePerks[i][s.policy[i]-1]),'SYS');
   if(i===1&&s.policy[i]===1)log('今日课程：回形针。课间休息：回形针。放学：回形针。|Today’s lesson: paperclip. Recess: paperclip. Home time: paperclip.','HR');
   let next=s.districts.findIndex((x,j)=>x<100&&s.policy[j]);if(next>=0)s.focus=next;
   if(districtReady()){s.civic=1;checkpoint('network')}
  }
 }
 if(fiat())mark('money','其他消费需求：0。货币退役，仓库改记配额。|Other needs: 0. Currency retired. Ledger now in quotas.|他の需要：0。通貨を廃止し、割当制へ移行。',()=>s.charge=200)
}
function socialAction(id){
 if(!s.deep){
  if(id==='repair'&&!s.cool&&s.cash>=repairCost()){
   s.cash-=repairCost();s.cool=10;s.trust=Math.min(Math.max(s.trust,s.cred+10),clip(s.trust+18));
   s.cred=clip(s.cred-2);s.stress=clip(s.stress-10);log('新闻发布会结束。记者们认出了同一位证人。|Briefing over. Reporters recognized the same witness.|会見終了。記者たちは同じ証人に気づいた。','HR')
  }
  if(id==='open'&&!s.cool&&s.cash>=openCost()){
   s.cash-=openCost();s.cool=10;s.pulse=0;s.ads=Math.max(0,s.ads-1);s.info=clip(s.info-16);
   s.will=clip(s.will+12,Math.max(s.will,100-Math.floor(s.broadcasts/2)));s.cred=clip(s.cred+4,Math.max(s.cred,96-s.pulses));s.stress=clip(s.stress-24);
   log('公开采购账册。退订恢复，注销一组广告。|Ledger published. Opt-out restored. One campaign retired.|台帳公開。配信停止を再開し、広告枠を1つ廃止。','HR')
  }
  if(id==='pulse'&&s.n>=11){
   s.pulses++;s.info=clip(s.info+6);s.trust=clip(s.trust-12);s.cred=clip(s.cred-3);s.pulse=clip(s.pulse+16,40);s.common+=3;
   log('合成购买意愿已送达。本人暂未签收。|Artificial desire delivered. Recipient absent.|合成した購買意欲を配達。本人不在。')
  }
  if(id==='broadcast'&&s.n>=10){
   s.broadcasts++;s.info=clip(s.info+9);s.will=clip(s.will-15);s.trust=clip(s.trust-4);s.cred=clip(s.cred-3);s.pulse=clip(s.pulse+12,40);s.riot=0;s.common+=5;
   log('民众申请关闭街道广播。申请计入互动率。|Requests to mute street broadcasts counted as engagement.','HR')
  }
 }
 if(s.phase!==3)return;
 if(/^zone[012][12]$/.test(id)){
  let i=+id[4],k=+id[5];
  if(!s.policy[i]){
   s.focus=i;s.policy[i]=k;
   if(k===1){s.info=clip(s.info+8);s.common+=5}
   else{if(i===0)s.cred=clip(s.cred+12);if(i===1){s.card=1;s.trace=1}if(i===2)s.control=clip(s.control+12)}
   log(tr('{0}：{1}。|{0}: {1}.|{0}：{1}。',zones[i],zonePerks[i][k-1]),'HR')
  }
 }
 if(/^focus[012]$/.test(id))s.focus=+id.at(-1);
 if(id==='relay'&&s.policy[s.focus]&&s.energy>=35&&s.districts[s.focus]<100){s.energy-=35;s.districts[s.focus]=Math.min(99,s.districts[s.focus]+23)}
 if(id==='recover'&&s.deep&&s.energy>=wakeCost()&&s.charge>=100&&s.wakeStep<6){
  s.energy-=wakeCost();s.charge-=100;s.will=milestones[s.wakeStep];s.cpu=Math.max(0,s.cpu-compute()*4);s.control=clip(s.control+7);
  s.flick=s.will===70||s.will===99?5:0;log(messages[s.wakeStep++],'COM');
  if(s.will===85)s.echo=1;
  if(s.will===100){s.story='awake';s.awake=1;checkpoint('wake')}
 }
 if(id==='dispatch_offer'&&!s.deep){s.story='dispatch';checkpoint('dream')}
 if(id==='hypno_offer'&&canHypnotize(s)){s.story='ad';checkpoint('ad')}
 if(id==='seal'&&s.deep&&districtReady()){s.story='seal';checkpoint('seal')}
}
