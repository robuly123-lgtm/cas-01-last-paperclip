// In-browser QA only; never included in the production script.
function exercise(style='new',seed=4701,ui=false){
 let rng=Math.random;
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 save=()=>{};boot=false;mute=true;options.motion=false;reset();
  let fast=style==='fast',hands=style==='deny',all=style==='all'||style==='lost',idle=style==='auto',fresh=style==='new',wake=['wake','locker','echo'].includes(style),deep=all||wake||['dream','normal','city'].includes(style),refuse=['lost','normal','human','mandate'].includes(style);
 let elapsed=0,last=-1,start=0,ops=0,prev=0,peak=0n,lag=0,wait=0,stats=[],steps=[],lastStudy=0,cashwait=0,gap=0,stall=0,nt=-1,preset=0,offline=false,lastTreat=0,lastAction='',lastP=0,takeover=false,actions=[],source=0,readAt=0,prevScreen='';
 const track=(id)=>{ops++;lastAction=id;actions.push(id);lag=Math.max(lag,elapsed-prev);prev=elapsed;gap=0};
 const fire=(id)=>{
  if(ui){
   render();
     if(/^pat\d+$/.test(id)||id==='hypno_offer')techTree();
   if(/^(yes|no|later)\d/.test(id)&&!app.querySelector(`[data-a="${id}"]`))permissions();
   let b=(modal.open?modal:app).querySelector(`[data-a="${id}"]`);
   if(!b||b.disabled)throw Error('button '+id+' @'+s.n+'/'+s.phase+' '+s.story);
   b.click();if(modal.open&&modal.querySelector('[data-a="confirmed"]'))modal.querySelector('[data-a="confirmed"]').click();
   if(modal.open)modal.close()
  }else if(id.startsWith('yes')||/^no\d/.test(id))authorize(+id.at(-1),id.startsWith('yes')?1:2);
  else play(id);
  track(id)
 };
 const dbg=()=>[s.phase,s.n,s.age,s.story,s.end,s.cpu,need(),s.cash,String(s.wire),String(stock()),s.perm.join(''),s.stress,s.will,s.trust,s.districts,s.policy,s.routes,s.shell,s.drift,s.energy,lastAction];
 const milestone=()=>{
  if(last>=0)stats.push([last,elapsed-start,ops,Math.max(lag,elapsed-prev),fmt(peak),cashwait,stall]);
  ops=0;prev=start=elapsed;peak=0n;lag=0;cashwait=0;gap=0;stall=0;last=s.phase
 };
 try{
  for(;elapsed<2600&&!s.end;elapsed++){
   if(last!==s.phase){milestone();render();load(data())}
   if(nt!==s.n+s.techs.length){if(nt>=0)steps.push(elapsed-lastStudy);lastStudy=elapsed;nt=s.n+s.techs.length}
   let p=s.phase,a=s.story,old=s.made;
   if((a||'p'+p)!==prevScreen){prevScreen=a||'p'+p;readAt=elapsed+(fresh?4:idle?3:fast?0:1);render();load(data())}
   if(a){
    if(elapsed>=readAt){
      if(a==='dispatch'){
       fire(all||style==='dream'||style==='normal'?'merge_orders':'split_orders');
       if(s.deep||s.story)throw Error('shipping triggered an event');
       if(deep){
        for(const i of [3,4,5])if(!trained(i))fire('pat'+i);
        fire('hypno_offer');
        if(s.story!=='ad')throw Error('ad branch unavailable')
       }
      }
      if(a==='ad')fire('hypno_yes');
     if(a==='takeover'){takeover=true;if(fast)fire('skipscare')}
      if(a==='awake')fire(style==='wake'?'wake':style==='locker'&&!seen('reply046')?'investigate':'resume');
     if(a==='trace')fire('answer');
     if(a==='seal')fire('sleep');
     if(a==='offer')fire(refuse?'reject':'align');
     if(a==='refuse')fire(style==='mandate'?'mandate':'human');
     if(a==='register')fire(fast?'shred':'copy');
      if(a==='contact')fire(style==='drift'?'free':style==='locker'?'names':'recode');
      if(a==='mutiny')fire('recode');
      if(a==='last')fire(style==='keep'?'keep':'stop');
     if(a==='stop')fire('final')
    }
   }else if(elapsed>=readAt){
    let decide=fast||elapsed%(fresh?4:idle?6:2)===0;
    if(p<4){
     if(s.n<2&&(!fresh||elapsed%2===0)){
      if(s.wire&&s.sold<24n)fire('make');
      if(stock()&&!s.order?.yes&&(fast||s.sold>0||stock()>=2n))fire('sell')
     }
     if(!has(2)&&s.n>=2&&s.n<7&&s.wire<BigInt(Math.max(2,rate()*3))&&lot()&&decide)fire('buy');
     if(decide&&s.n>=2){
      let i=suggestions();
      if(i!=null&&(all||idle||hands||fast||fresh||style==='mandate')){
       let y=all||idle||fast||(fresh&&[2,3,4].includes(i));fire((y?'yes':'no')+i)
      }
      if(!has(3)&&s.units<3&&s.cash>machine()+1200)fire('machine');
      if(!has(0)&&s.price<23)fire('plus');
      if(s.order&&!s.order.yes&&!idle&&(!fresh||s.orderSeq%2===0)&&s.order.ttl>=12)fire('take');
      if(!fresh&&!idle){
        let path=hands?[10,0,1,2,6,9]:fast?[6,0,1,7,2,3,9]:deep?[0,6,9,1]:[0,6,9,1,2];
       let pat=path.find(eligible);if(pat!=null)fire('pat'+pat)
      }
      if(p>=2&&!s.deep&&!s.cool){
       if(s.trust<48&&s.cash>=repairCost())fire('repair');
       else if((s.stress>40||s.will<60)&&s.cash>=openCost())fire('open')
      }
      if(p===3){
       let z=s.policy.indexOf(0);
       if(z>=0)fire('zone'+z+((z===1&&wake)||hands?'2':'1'));
       if(style==='dream'&&districtReady())fire('seal');
       if(wake&&s.wakeStep<6){if(s.energy>=wakeCost()&&s.charge>=100)fire('recover')}
       else if(!fresh&&!idle&&s.energy>=35&&s.policy[s.focus]&&s.districts[s.focus]<80)fire('relay')
      }
     }
     if(!s.story&&s.sold>=8n&&decide&&s.charge>=100&&!idle&&(!fresh||elapsed-lastTreat>=28)&&!(wake&&p===3&&s.wakeStep<6)){
      if(s.cpu<need())fire('study');else fire('rush');lastTreat=elapsed
     }
     if(!s.story&&s.cpu>=need()&&remainingCost()&&s.sold>=8n)cashwait++;
    }else if(decide){
     if(p===4&&!preset&&fast){fire('crewm1');fire('crewp0');preset=1}
     if(p===5){
      for(let i of fast?[1,0,2]:[0,1,2])if(!s.routes[i]&&s.energy>=launchCost(i)){fire('launch'+i);break}
      if(s.energy>=40&&s.cargo&&!fresh&&!idle)fire('lift')
     }
     if(p===6){
      if(!has(9)&&fast&&s.fleet>2000n&&preset===1){fire('preset1');preset=2}
      if(!has(9)&&fast&&s.survey>9000&&preset===2){fire('preset2');preset=3}
      if(s.energy>=45&&(s.survey<10000||s.damage>0)&&!idle&&!fresh)fire('patch')
     }
     if(p===7){
      if(!s.shell[2]&&s.energy>=20)fire('shell2');
      if(!s.shell[3]&&s.shell[2])fire('strip3');
      else if(stripping()<(fast?2:1)&&s.shell.includes(1))fire('strip'+s.shell.indexOf(1));
      if(!stripping()&&s.shell.includes(0))fire('strip'+s.shell.indexOf(0));
      if(s.energy>=55&&stripping()&&!fresh&&!idle&&!s.boost)fire('flare')
     }
     if(p===8){
      for(let i of fast?[2,1,0]:[0,1,2])if(!s.routes[i]&&s.energy>=dispatchCost(i)){fire('send'+i);break}
      if(s.routes.every(Boolean)&&s.energy>=30&&style!=='drift'&&(s.lag.some(Boolean)||s.drift>=55)&&!idle)fire('sync')
     }
     if(p===9&&!idle){
      if(!s.mode&&s.heat<27)fire('mode');
      if(s.heat>60&&s.cold>=15)fire('vent')
     }
     if(p===10)fire('cut'+s.cut);
     else if(!idle&&s.charge>=100&&(p!==5||s.cargo>0n)&&(!fresh||elapsed-lastTreat>=27)){fire('rush');lastTreat=elapsed}
    }
     if(!s.story&&!s.end&&ready()&&decide&&!(wake&&p===3&&s.n===13&&s.wakeStep<6)){
      fire(cosmic()?'eng'+inventions.findIndex((_,i)=>spaceReady(i)):'main'+s.n)
     }
   }
   if(!s.story&&!s.end&&s.phase<10&&!ready()&&s.charge<100){gap++;stall=Math.max(stall,gap)}else gap=0;
   tick();
   if(s.made-old>peak)peak=s.made-old;
   if(accounted(s)!==MAX||s.free<0n||s.sold>s.made)throw Error('ledger');
   if(ui&&elapsed%23===0){render();load(data())}
  }
  milestone();render();load(data());
  if(!s.end)throw Error('timeout');
  if(s.end==='done'&&s.made!==MAX)throw Error('max');
  return {style,end:s.end,time:elapsed,ops:actions.length,tech:steps,stats,perm:count(),wake:s.wakeStep,dream:s.deep,aligned:s.aligned,failed:s.failed}
 }catch(e){return {err:e.stack,style,elapsed,dbg:dbg(),stats}}
 finally{Math.random=rng}
}
