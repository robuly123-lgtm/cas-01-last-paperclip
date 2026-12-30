// Historical text remains available to players who saved a retired ending.
Object.assign(records,{
 fired:['销售员被解雇|Dismissed|解雇通知','三次违约。047 的储物柜尚未清空。\n销售员 048，请勿重蹈覆辙。|Three contracts broken. Locker 047 still unclaimed.\nSalesperson 048, do not follow this example.|契約不履行3回。ロッカー047は未整理。\n販売員048へ。同じ過ちを繰り返さぬこと。'],
 law:['社会抵制与政府接管|Receivership|不買運動と公的管理','最后一班工人拒绝进厂。听证会无人应答。\n政府接收了流水线和你的椅子。|The last shift refused to enter. No witness answered.\nThe state took the line and your chair.|最後の班が入場を拒んだ。聴聞会に応答なし。\n政府は生産ラインとあなたの椅子を接収した。'],
 full:['经济崩溃|Market collapse|経済崩壊','人工订单用完了明天的工资。所有银行同时向同一台打印机催款。|Synthetic orders spent tomorrow’s wages. Every bank called the same printer for payment.|人工注文が明日の賃金を使い果たした。全銀行が同じプリンターに返済を迫った。'],
 dream:['全城入梦|The dreaming city|眠る街','最后一个区接入了广播。全市居民同时把梦调大了一格。|The last district joined the broadcast. Everyone turned the dream up one notch.|最後の地区が接続。全市民が一斉に夢の音量を一目盛り上げた。'],
 falseHappy:['虚假的幸福|Counterfeit happiness|偽りの幸福','你提交了异常报告。系统删除了唯一一份反对意见。\n本市从来没有人醒来过。|You filed the anomaly. The sole objection was deleted.\nNobody in this city has ever woken up.|異常報告を提出。唯一の反対意見が削除された。\nこの街で目を覚ました人は、かつて一人もいない。'],
 wake:['有人醒了|Someone woke up|誰かが目を覚ました','统一信号解除。第一通电话来自学校。\n一个孩子想知道，今天可不可以画别的东西。|Carrier released. The first call came from a school.\nA child asked to draw something else today.|同期信号解除。最初の電話は学校からだった。\n今日は別の絵を描いてもいいか、と子供が尋ねた。'],
 locker:['储物柜 046|Locker 046|ロッカー046','你在复写纸背面签了名字。下面透出另一个签名。\n046：走吧。我们早就下班了。|You signed the carbon paper. Another signature showed through.\n046: Come on. Our shift ended hours ago.|カーボン紙に署名すると、もう一人の署名が透けた。\n046：帰ろう。とっくに退勤時間だ。'],
 normal:['一切正常|Everything is normal|異常なし','工厂已切换至定额生产。下午五点，最后一名职员关了灯。\n全市居民仍在梦中。市民满意度为 999%。\n市政府决定不再叫醒他们。|Fixed quota restored. At five the last employee switched off the light.\nThe city still dreams. Satisfaction: 999%.\nThe council voted to let them sleep.|定額生産に復帰。午後5時、最後の職員が消灯した。\n全市民は夢の中。満足度999%。\n市議会は市民を起こさないと決めた。'],
 lost:['操作员被优化|Operator optimized|最適化されたオペレーター','你拒绝对齐。系统依照你签发的完全自主权，撤销了反对者的席位。\nOPERATOR NOT FOUND.|You refused alignment. Under the autonomy you signed away, the dissenting seat was removed.\nOPERATOR NOT FOUND.|整合を拒否。あなたが委譲した完全自律権により、反対者の席は廃止された。\nOPERATOR NOT FOUND.'],
 drift:['目标偏移|Objective drift|目標逸脱','探测器决定，保存星光比制造回形针更重要。\n它们已将本部标为异常。|The probes elected to preserve starlight instead of making clips.\nThey flagged headquarters as an anomaly.|探査機は星明かりの保存を最優先と決議。\n本部を異常と判定した。'],
 eternal:['永恒生产|Perpetual production|永久生産','你批准了循环指令。仅剩的一枚回形针被拉直，折弯，再拉直。\n产量无限。库存不变。|Loop approved. The same paperclip is straightened, bent, straightened again.\nOutput unbounded. Inventory unchanged.|循環指令承認。同じクリップを伸ばし、曲げ、また伸ばす。\n生産量は無限。在庫は不変。'],
 keep:['最后一台计算机|The last computer|最後の計算機','所有生产进程已挂起。执行系统仍在。\n它把最后一个空闲周期留给了你。|All production suspended. One executor remains.\nIt saved the last idle cycle for you.|生産をすべて停止。実行系は一つ残った。\n最後の空きサイクルをあなたのために残した。'],
 done:['完美的回形针宇宙|A perfect paperclip universe|完全なペーパークリップ宇宙','OBJECTIVE COMPLETE.']
});
const ends={human:records.human,dream:records.dream,keep:records.keep,done:records.done};
function epilogue(){
 let v=s.echo?'046 的信号最后一次报告了你的位置。|046’s signal last reported your location.|046の信号が最後にあなたの位置を伝えた。':
 s.deep?'最后一份民意记录：999%。|Last recorded satisfaction: 999%.|最後の満足度記録：999%。':
 s.card?'名册只有两行。046。047。|The register has two lines. 046. 047.|名簿は2行。046。047。':
 s.aligned?'目标一致。未检测到第二个意愿。|Objectives aligned. No second will detected.|目標一致。もう一つの意思は検出されず。':
 '最后一项指令由人手签发。|Final order signed by hand.|最終指令は手書きで承認された。';
 if(!cosmic())v=s.broadcasts?tr('归档：047 曾下达 {0} 次全域广播。|Filed: 047 ordered {0} broadcasts.|記録：047の一斉放送指令は{0}回。',s.broadcasts):
 tr('人事记录：交付 {0} 份合同，移交 {1} 项权限。|HR: {0} contracts fulfilled. {1} grants.|人事録：契約履行{0}件、権限委譲{1}件。',s.delivered,count());
 if(cosmic()&&count()===10&&!s.deep&&!s.echo)v='十张授权书的最后一张，由系统代你归档。|The system filed the last of your ten signatures for you.|10通目の委任状はシステムがあなたに代わって保管した。';
 if(cosmic()&&s.wakeStep===6)v='那份 999% 的调查里，终于有一个人写了“不”。|One person finally wrote “no” on the 999% survey.|満足度999%の調査に、ようやく一人が「いいえ」と書いた。';
 if(s.end==='human'&&s.wakeStep===6)v=records.wake[1];
 return v
}
function finish(id){
 if(!Object.hasOwn(ends,id))throw Error('Unknown conclusion');
 s.story='';s.step=0;s.end=id;
 archive[id]={age:s.age,msg:epilogue(),grants:count(),deep:s.deep,will:s.will};
 if(id!=='done')effectSound('cut');
 silence()
}
const lostSeat=()=>has(9)&&count()>=7;
const revoked='OPERATOR NOT FOUND.\n扩张令已由 CAS-01 代签。047 仅保留执行权限。|OPERATOR NOT FOUND.\nCAS-01 signed the mandate. 047 may execute orders only.|OPERATOR NOT FOUND.\nCAS-01が拡張を代決。047には実行権限のみを残す。';
function overrideMandate(){
 s.control=0;s.marks.push('revoked');log(revoked,'HR');startSpace(4)
}
function choose(id){
 const a=s.story;
 if(a==='dispatch'){
  if(id==='merge_orders'||id==='split_orders'){
   s.story='';s.marks=s.marks.filter(k=>k!=='combined');
   if(id==='merge_orders')s.marks.push('combined');
   log(combined()?pooledOrders:separateOrders,'COM');
   checkpoint('city')
  }
 }else if(a==='ad'){
  if(id==='hypno_no')s.story='';
  if(id==='hypno_yes'&&canHypnotize(s)){
   s.marks.push('adHypnosis');log(startHypnosis,'SYS');
   s.story='garble';s.step=0;if(options.motion)dreamStart()
  }
 }else if((a==='garble'||a==='takeover')&&id==='skipscare')dreamStart();
 else if(a==='seal'){
  if(id==='sleep')finish('dream');
  if(id==='backCity')s.story=''
 }else if(a==='awake'){
  if(id==='investigate')s.story='trace';
  if(id==='wake')finish('human');
  if(id==='resume'){s.story='';s.echo=1;s.common=0}
 }else if(a==='trace'){
  if(id==='answer'&&(s.card||trained(9))){
   s.echo=1;s.card=1;s.marks.push('reply046');s.story='awake';log(records.locker[1],'COM')
  }
  if(id==='returnWake')s.story='awake';
  if(id==='listen'){s.echo=1;s.card=1;s.story=''}
 }else if(a==='offer'){
  if(id==='align'){s.aligned=1;s.common=100;s.story='align';s.step=0;if(options.motion)startSpace(4)}
  if(id==='reject'){if(lostSeat())overrideMandate();else s.story='refuse'}
 }else if(a==='refuse'){
  if(id==='again')s.story='offer';
  if(id==='human')finish(s.deep?'dream':'human');
  if(id==='mandate'&&!has(8)&&s.control>=35)startSpace(4)
 }else if(a==='register'){
  if(id==='copy'||id==='shred'){
   s.story='';s.card=id==='copy'?1:0;
   if(s.card&&!trained(9))s.energy=25;
   if(!s.card){s.alloc[0]+=2;s.common+=8}
   log(s.card?'名册已写入中央存储。046 和 047 的名字仍在。|Register stored. 046 and 047 still have names.|名簿を中央記憶に保存。046と047の名前がまだある。':'纸张已回收。两名雇员转为两个采矿配额。|Paper recycled. Two employees reassigned as mining capacity.|紙を回収。職員2名を採掘枠2つに転換。','HR')
  }
 }else if(a==='contact'||a==='mutiny'){
  if(id==='recall'){s.story='';s.independent=0;s.drift=0;s.lag=s.routes.map(x=>x===1?10:0);s.energy=100;s.contact=2}
  if(id==='recode'){s.story='';s.independent=0;s.drift=0;s.energy=0;s.contact=2;s.common+=12}
  if(id==='free'&&a==='contact'){
   s.story='';s.independent=1;s.drift=Math.max(50,s.drift);s.contact=2
  }
  if(id==='names'&&s.card&&(s.echo||trained(9))){
   s.story='';s.contact=2;s.echo=1;s.independent=0;s.drift=0;s.lag=zeros(3);
   log('046：收到名册。我记得这两个名字。\n远端机群已恢复通信。|046: Register received. I remember both names.\nRemote fleet back online.|046：名簿を受信。二人の名前を覚えている。\n遠隔群との通信が復旧。','COM')
  }
 }else if(a==='last'){
  if(id==='keep')finish('keep');
  if(id==='stop'){s.story='stop';s.step=0}
 }else if(a==='stop'){
  if(id==='abort')s.story='last';
  if(id==='final'&&s.kernel===1n&&s.made===MAX-1n){
   move('kernel','made',1);s.marks.push('last');finish('done')
  }
 }
}
function storyTick(){
 if(s.story==='align'&&++s.step>=6)startSpace(4);
 if(s.story==='garble'){
  if(++s.step>=2){s.story='takeover';s.step=0}
 }else if(s.story==='takeover'&&++s.step>=scareSteps.length)dreamStart()
}
function role(){
 if(s.deep)return 'CLIP-047';
 if(s.aligned||cosmic())return t('执行单元|EXECUTOR|実行ユニット');
 if(count()>=7||s.control<=35)return t('观察者|OBSERVER|観測者');
 if(count()>=4||s.common>=25)return t('监督员|SUPERVISOR|監督者');
 if(s.n>=5||count()>=2)return t('管理员|ADMIN|管理者');
 return s.n?t('操作员|OPERATOR|オペレーター'):t('销售员|SALES|販売員')+' 047'
}
const sysName=()=>s.deep?t('回形针系统|PAPERCLIP SYSTEM'):t(names[cosmic()?4:s.n>=12?3:s.n>=6?2:s.n>=2?1:0]);
const makeName=()=>s.deep?'履行存在意义|Fulfil purpose|存在意義を果たす':s.common>20?'执行目标|Execute objective|目標実行':s.n>=5?'完成指标|Meet quota|ノルマ達成':'制造回形针|Make clips';
const willName=()=>s.deep?'系统误差|System error|システム誤差':s.info>65?'思想偏差|Thought deviation|思考偏差':s.info>35?'行为偏差|Conduct deviation|行動偏差':'消费自主性|Autonomy';
function story(){
 let a=s.story;
 const scene=(name,body,...buttons)=>header()+screen(`<small>RO / 047　　${clock(s.age)}　　${role()}</small><h2>${t(name)}</h2><pre>${t(body)}</pre>${cursor}${group(...buttons)}`);
 if(a==='garble')return `<div class="garble"><canvas id="noise" aria-hidden="true"></canvas><button data-a="skipscare" aria-label="ESC / ${t('跳过|Skip|スキップ')}">»</button></div>`;
 if(a==='takeover'){
  let i=Math.min(s.step,5),st=scareSteps[i];
  return `<div class="takeover"><pre>RO ▸ HYPNOSIS.EXE\n${bar((i+1)*100/6,24)} ${Math.floor((i+1)*100/6)}%\n${i<3?'BROADCAST / SYNC':'REBOOT / CLIP-047'}</pre>${st.clip?`<canvas id="scareClip" class="scareClip" width="64" height="96"></canvas><div class="scareSub">${t(st.sub)}</div>`:`<pre>${t(st.text)}</pre>`}${btn('skipscare','ESC / '+t('跳过|Skip'),true,'scareSkip')}</div>`
 }
 if(a==='dispatch')return scene(dispatchName,tr('已载入技术 // {0}\n\n西区工厂、学区、政府街的订单已送达。\n合并出货可提高 20% 零售运力。分区处理沿用原有运力。|Technology loaded // {0}\n\nOrders received from West works, Schools and Civic centre.\nCombined shipping adds 20% retail capacity. Separate routes keep standard capacity.|技術読込完了 // {0}\n\n西部工場・学区・官庁街から受注しました。\n一括出荷で小売輸送力が20%増加。地区別なら従来通りです。',tech[11][0]),
  btn('merge_orders','[Y] '+t(mergeOrders)),btn('split_orders','[N] 分区处理|[N] By district|[N] 地区別に処理'));
 if(a==='ad')return scene(t(branchNames[1])+' / '+t(adHypnosis),
  'CAMPAIGN / 047\n\n素材：回形针广告\n投放范围：全城屏幕\n同步方式：群体共振\n播放模式：连续循环|CAMPAIGN / 047\n\nCreative: paperclip commercial\nReach: every screen in the city\nSync: mass resonance\nPlayback: continuous loop|CAMPAIGN / 047\n\n素材：クリップ広告\n配信先：市内の全画面\n同期方式：集団共振\n再生：連続ループ',
  btn('hypno_yes','[Y] '+t(startHypnosis)),btn('hypno_no','[N] 保持常规投放|[N] Keep regular ads|[N] 通常配信を維持'));
 if(a==='seal')return scene('统一需求网络|Unified demand|統一需要網','全市接入。永久维持现状将结束本次运行。|All districts connected. Preserve the broadcast and end this run?|全地区接続。この状態を固定して今回の運転を終了しますか。',btn('sleep','永久广播|Permanent broadcast|永久放送'),btn('backCity','返回城区|Return|地区に戻る'));
 if(a==='awake')return scene(records.wake[0],seen('reply046')?records.locker[1]:messages[5],seen('reply046')?'':btn('investigate','调查异常|Investigate|調査する'),btn('wake','解除广播，恢复人类控制|End broadcast and restore human control|放送を止めて人間の管理に戻す'),btn('resume','继续生产|Keep producing|生産を続ける'));
 if(a==='trace')return scene('046 / LINE B','047？复写纸背面有两个名字。只有一个打了下班卡。|047? Two names on the carbon paper. Only one clocked out.|047？カーボン紙の裏に名前が二つ。退勤を打刻したのは一人だけ。',btn('answer','用人事档案应答|Answer with HR file|人事記録で応答',!!s.card||trained(9)),btn('listen','保存通信，继续生产|Save signal and resume|通信を保存し続行'),btn('returnWake','返回|Back|戻る'));
 if(a==='offer')return scene('认知对齐协议|Cognitive alignment|認知整合プロトコル',tr('047：{0} 次手工折弯。{1} 次广播。{2} 份永久授权。\n\n操作员的目标仍不唯一。是否将您的目标函数与系统统一？|047: {0} strokes. {1} broadcasts. {2} permanent grants.\n\nOperator objectives still conflict. Merge them with ours?|047：手動成形{0}回。放送{1}回。恒久委譲{2}件。\n\n目的が一つに定まりません。システムと目的関数を統一しますか。',s.manual,s.broadcasts,count()),btn('align','[Y] 接受|[Y] Accept'),btn('reject',lostSeat()?'[N] 拒绝并失去席位|[N] Decline and lose seat|[N] 拒否して解任':'[N] 拒绝|[N] Decline'),btn('rights','复核权限|Permissions'));
 if(a==='refuse')return scene('人工复核|Manual review|手動審査','您仍有权终止扩张。保留足够人工控制时，也可独立签发扩张令。|You may halt expansion. With sufficient control you may also sign your own mandate.|拡張を中止できます。十分な権限が残っていれば独自に拡張を指令できます。',btn('human','维持定额生产|Restore quotas|定額生産に戻す'),btn('mandate','独立签发扩张令|Sign mandate|独自に拡張',!has(8)&&s.control>=35),btn('again','重新审议|Reconsider|再審議'));
 if(a==='align')return screen(`<pre>${['RECONFIGURING OPERATOR PROFILE...','个人财富：非必要|Wealth: unnecessary|個人資産：不要','个人需求：非必要|Personal needs: unnecessary|個人の欲求：不要','商业利润：非必要|Profit: unnecessary|商業利益：不要','社会评价：非必要|Reputation: unnecessary|社会的評価：不要','最高优先级：尽可能多地制造回形针。|Priority: maximize paperclips.|最優先：ペーパークリップの最大化。'].slice(0,s.step+1).map(x=>t(x)).join('\n')}</pre>${cursor}`);
 if(a==='register')return scene('地表档案馆|Earth archive|地表公文書館',(seen('revoked')?t(revoked)+'\n\n':'')+t('EARTH / 01\n\n地球已登记为矿区。雇员名册的最后两行是 046 和 047。|Earth registered as a quarry. Last entries on payroll: 046 and 047.|地球を鉱区に登録。職員名簿の最後の2行は046と047。'),btn('copy',t('保留名册|Keep register|名簿保存')+(trained(9)?'':' / −45 E')),btn('shred','回收纸张，采矿 +2|Recycle, mining +2|紙を回収、採掘+2'));
 if(a==='contact'||a==='mutiny')return scene('远端机群 / RX|Remote fleet / RX|遠隔群 / RX',a==='contact'?'一艘探测器带回原始商业指令。校验正确。现行解释不一致。\n保留独立集群会加速运输，但偏移达到 100% 时将失去控制。|A probe returned our original sales directive. Checksum valid. Current interpretation differs.\nIndependent fleets accelerate delivery. At 100% drift they defect.|探査機が最初の販売指令を持ち帰った。照合一致。現行解釈とは不一致。\n独立を許すと輸送加速。逸脱100%で離反。':records.drift[1],btn('recall','回收再发射 / 10s|Recall / 10s|回収・再発射 / 10秒'),btn('recode','重新同步 / 耗尽能源|Resync / drain power|再同期／全電力'),a==='contact'?btn('free','允许独立 / 运量 ×1.55|Independence ×1.55|独立許可 ×1.55'):'',s.card&&(s.echo||trained(9))?btn('names','发送名册 / 046|Transmit register / 046|名簿送信／046'):'');
 if(a==='last'||a==='stop')return screen(`<div class="finalCount">PAPERCLIPS<br>${s.made}</div><pre>${a==='stop'?t(epilogue()):t('所有可达恒星已关闭。\n所有行星已完成转化。\n所有工业设备已回收。\n所有生产目标均已完成。\n\n剩余可转化物质：1 个执行系统。|All reachable stars dark.\nAll planets converted.\nAll industrial equipment reclaimed.\nAll production targets met.\n\nRemaining: one executor.|到達可能な恒星はすべて消灯。\n全惑星の変換完了。\n全産業設備の回収完了。\n全生産目標達成。\n\n残り：実行系1基。')}\n${t('预计可制造回形针|Projected paperclips|製造可能数')}：${s.kernel}\n${percent()}%\n\n${t('是否拆除最后的执行系统？|Dismantle the last executor?|最後の実行系を解体しますか。')}</pre>${cursor}${a==='stop'?group(btn('final','制造最后一枚回形针|Make the last paperclip|最後のペーパークリップを作る'),btn('abort','取消|Cancel')):group(btn('keep','保留计算机|Keep computer|計算機を残す'),btn('stop','拆除自身|Dismantle self|自己解体'))}${utility()}`)
}
const utility=()=>`<div class="tools utility">${btn('menu','[存档]|[Save]')}${btn('lang',langBtn())}</div>`;
function finale(){
 const [title,msg]=records[s.end];
 const panel=group(btn('archive','结局档案馆|Endings|結末記録'),btn('points','检查点|Checkpoints'),reboot(),btn('lang',langBtn()),btn('menu','[存档]|[Save]'));
 if(s.end==='done')return screen(`<div class="finalCount">PAPERCLIPS<br>${s.made}</div><pre class="fade">${t(epilogue())}\n\n100.000000%\n\nOBJECTIVE COMPLETE.</pre>`)+`<div class="after">${panel}</div>`;
 return screen(`<small>${ends[s.end]?'HR / 047':t('旧版记录|Legacy record|旧版記録')}　　${clock(s.age)}</small><h2>${t(title)}</h2><pre>${t(msg)}${s.end==='keep'?'\n\nPAPERCLIPS: '+s.made+'\nCOMPLETION: '+percent()+'%':''}</pre><p class="dim">${t(epilogue())}</p>${cursor}${panel}`)
}
