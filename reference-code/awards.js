// One line per decimal order, from 10^0 to 10^56. No floating-point thresholds.
const citations=[
 // 0–6
 '人事部终于有东西夹住你的合同了。|HR can finally fasten your contract.|ようやく人事部があなたの契約書を留められます。',
 '你的食指已列入固定资产。|Your index finger is now a fixed asset.|人差し指を固定資産に計上しました。',
 '奖金已发放。是一卷没弯过的奖金。|Bonus issued. It comes on a spool.|賞与を支給。まだ曲げていない一巻です。',
 '046 的辞退通知终于装订好了。|Dismissal notice 046 is finally bound.|046の解雇通知をようやく綴じました。',
 '董事会鼓掌三秒。已从工时扣除。|The board applauded for three seconds. Time deducted.|役員会が3秒間拍手。労働時間から差し引きました。',
 '工厂获评最佳雇主。投票人：工厂。|Best employer: the factory. Voter: the factory.|最優良雇用主は工場。投票者も工場。',
 '庆功宴取消了。每张请柬都夹得太紧。|Banquet canceled. Nobody could open the invitations.|祝賀会は中止。招待状が固く留められ、誰も開けません。',
 // 7–16
 '仓库申请扩建。申请已占用最后一个仓库。|The storage request filled the last warehouse.|倉庫増設の申請書で最後の倉庫が埋まりました。',
 '本市已实现人均拥有。至于本人，另行统计。|Everyone has a share. People will be counted later.|一人当たりの配給完了。人数は後日集計します。',
 '退货部正式成立。门朝里开。|Returns department open. The door swings inward.|返品窓口を開設。扉は内開きです。',
 '纸张正式成为回形针的选配件。|Paper is now an optional accessory.|紙は別売りの付属品になりました。',
 '失物招领处找到了整条街。|Lost and Found has recovered a street.|遺失物係が通りを一本発見しました。',
 '消耗一座图书馆，保住了全部书签。|One library spent. All bookmarks saved.|図書館を一館消費。しおりは全数保護しました。',
 '市长剪彩时没找到可以剪的那一头。|The mayor could not find an end to cut.|市長がテープの切り口を見つけられません。',
 '公园迁入地名档案。开放时间不变。|Park moved to the gazetteer. Hours unchanged.|公園を地名辞典に移転。開園時間は従来通りです。',
 '本季度没有工伤。工人已改列为原料。|No workplace injuries. Workers reclassified as supplies.|今期の労災はゼロ。従業員は原材料に分類済みです。',
 '本地房价降至零。地也一样。|Land prices hit zero. So did the land.|地価がゼロに。土地もゼロに。',
 // 17–26
 '地质学家请求把过去式加入所有地图。|Geologists request maps in the past tense.|地質学者より、地図をすべて過去形にする要請。',
 '风景已打包。请勿弯折。|Scenery packed. Do not bend.|景色を梱包しました。折曲厳禁。',
 '最后一座山已调平。水平仪表示满意。|Last mountain leveled. The spirit level approves.|最後の山を水平にしました。水準器も満足しています。',
 '海关宣布：本批货物包含海关。|Customs declares itself part of the shipment.|税関より申告。本貨物には税関を含みます。',
 '海运成本归零。海的部分已经处理完了。|Sea freight is free. The sea has been processed.|海運費はゼロ。海の処理が完了しました。',
 '海底电缆现已改称电缆。|Submarine cables are now called cables.|海底ケーブルの名称を「ケーブル」に変更。',
 '地壳保修失效。检测到擅自开盖。|Crust warranty void. Seal broken.|地殻の保証失効。無断開封を検知しました。',
 '地幔升温。办公室终于有暖气了。|Mantle exposed. The office finally has heating.|マントルを露出。ようやく事務所に暖房が入りました。',
 '故乡已按原地址寄出。退件原因：原地址已寄出。|Home mailed home. Returned: address also shipped.|故郷を元の住所に発送。住所も発送済みのため返送。',
 '地球仪仍然准确。请把球取下。|The globe is still accurate. Remove the ball.|地球儀は今も正確です。球を外してください。',
 // 27–36
 '人类终于摆脱了地心引力。地心先走了一步。|Gravity conquered. The centre of Earth went first.|地球の重力を克服。地球の中心が先に去りました。',
 '月球全年无休。月历改为一次性用品。|The Moon works every night. Calendars are disposable.|月は年中無休。月めくりカレンダーは使い捨てに。',
 '小行星带已收紧一格。|The asteroid belt is one notch tighter.|小惑星帯のベルトを一穴締めました。',
 '木星的红斑洗掉了。木星也洗掉了。|Jupiter’s spot washed out. So did Jupiter.|木星の大赤斑が落ちました。木星も落ちました。',
 '九大行星的争议已彻底解决。|The planet count is no longer disputed.|惑星の数を巡る論争に終止符を打ちました。',
 '第一台探测器申请产假。批准了三毫秒。|First probe granted three milliseconds of parental leave.|第1号探査機に3ミリ秒の育休を許可。',
 '机群合影失败。曝光期间新增了两代。|Fleet photo blurred. Two generations born during exposure.|集合写真は失敗。露光中に二世代増えました。',
 '所有分公司都自称总公司。会计已复制。|Every branch claims to be HQ. Accountant duplicated.|全支社が本社を自称。経理担当者を複製しました。',
 '探测器找到了生命。已寄出价目表。|Probes found life. Price list sent.|生命を発見。価格表を送付しました。',
 '宇宙很安静。客户大概在考虑。|Space is quiet. Customers must be thinking it over.|宇宙は静かです。お客様は検討中のようです。',
 // 37–45
 '太阳进入夜班。没有白班接替。|The Sun took the night shift. No day shift remains.|太陽が夜勤に入りました。日勤の交代要員はいません。',
 '日出改为按需提供。需求为零。|Sunrise available on request. Requests: zero.|日の出は予約制になりました。予約数ゼロ。',
 '能源部第一次关灯就省下了一颗恒星。|One flick of the switch saved a star’s worth of power.|省エネ初日、消灯一回で恒星一個分を節約。',
 '许愿请尽快。流星即将按重量结算。|Make a wish now. Shooting stars will be billed by weight.|願い事はお早めに。流れ星はまもなく量り売りです。',
 '星座缺件。请参照包装上的示意图。|Constellation incomplete. See diagram on box.|星座に欠品あり。箱の完成図をご参照ください。',
 '天文台转行考古。设备无需更换。|Observatories switched to archaeology. Same equipment.|天文台を考古学研究所に転用。設備はそのままです。',
 '星光仍在路上。发件人已经入库。|Starlight in transit. Sender in stock.|星明かりは配送中。差出人は入庫済み。',
 '夜空已清场。清洁费按颗收取。|Night sky cleared. Cleaning billed per star.|夜空の清掃完了。料金は星一個ごとに請求します。',
 '所有恒星获准永久休息。申请均由本部代填。|Stars granted permanent leave. HQ filed every request.|全恒星に永久休暇。本部が全申請を代筆しました。',
 // 46–56
 '银河系折好后，刚好能夹住自己的地图。|Folded, the galaxy can hold its own map.|銀河を曲げたら、ちょうど自分の地図を留められました。',
 '邻居终于回信了。信封里装着邻居。|The neighbours replied. The envelope held the neighbours.|お隣から返信。封筒の中身はお隣でした。',
 '跨星系会议全票通过。反对票还要飞六年。|Unanimous vote. Dissent arrives in six years.|銀河会議で全会一致。反対票は6年後に到着します。',
 '距离不再是问题。两端都已拆除。|Distance solved. Both ends dismantled.|距離の問題を解決。両端を解体しました。',
 '本部收到停产令。有效期已过九亿年。|Stop order received. Expired 900 million years ago.|生産停止命令を受信。9億年前に失効しています。',
 '所有货物包邮。收件地址请填“这里”。|Shipping is free. Enter “here” as the address.|全品送料無料。お届け先は「ここ」とご記入ください。',
 '银河系入选非物质文化遗产。|Our galaxy is now intangible heritage.|銀河系を無形文化遺産に登録しました。',
 '总账只剩一页。还缺一枚回形针。|One ledger page left. One clip short.|台帳は残り一枚。クリップが一個足りません。',
 '可观测宇宙已完成盘点。盘点员暂列在途。|Universe counted. Auditor listed as cargo in transit.|観測可能な宇宙の棚卸し完了。棚卸員は輸送中です。',
 '已为你保留最后一个工位。按废料计价。|One workstation reserved for you. Priced as scrap.|最後の席をお取りしました。くず鉄価格です。',
 '掌声未能播放。扬声器已计入本次产量。|Applause unavailable. Loudspeaker included in this batch.|拍手を再生できません。スピーカーは今回の生産数に含まれます。'
];
function awardMessage(n){
 const qty=n<10?fmt(10n**BigInt(n)):'10^'+n;
 return tr(`恭喜，已制造 {0} 枚回形针。{1}|Congratulations. {0} paperclip${n?'s':''} made. {1}|おめでとうございます。クリップ{0}個を製造。{1}`,qty,citations[n])
}
function congratulate(before){
 const first=before===0n?0:String(before).length,last=String(s.made).length;
 for(let n=first;n<last;n++)log(awardMessage(n),'SYS','award')
}
