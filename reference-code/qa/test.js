function trial(a,until=9){
 if(typeof effectSound==='undefined')window.checkpoint=window.sound=window.effectSound=()=>{};
 if(typeof finish==='undefined')window.finish=x=>s.end=x;
 s=initial();let r=[],prev=0,miss=0,wait=0;mute=true;
 for(let j=0;j<1600&&s.n<until&&!s.end;j++){
  if(s.n<2){play('make');play('sell')}
  if(s.n>=2&&s.wire<BigInt(rate())&&!has(2)&&s.n<7)play('buy');
  if(a&&s.charge>=100&&s.cpu<need())play('study');
  if(s.units<3&&s.n>=2&&s.cash>=machine()+1000)play('machine');
  if(a===2&&suggestions()!=null)authorize(suggestions(),1);
  if(a&&s.order&&s.n>=2)play('take');
  if(ready())research(s.n);
  if(s.n>r.length){r.push([s.n,s.age-prev,Math.floor(s.cash/100)]);prev=s.age}
  if(s.cpu>=need()&&s.cash<fees[s.n]+500)wait++;
  if(s.n!==until)tick();
  if(accounted(s)!==MAX)throw Error('ledger')
 }
 return [r,s.n,s.age,s.failed,s.end,wait]
}
function planetsTrial(a){
 trial(a,12);s.n=14;s.used=0;startSpace(4);s.story='';
 let r=[],prev=s.age,pk=0n;
 for(let j=0;j<2000&&s.phase<10;j++){
  let p=s.phase;
  if(s.story==='contact'){s.story='';s.drift=0}
  if(a&&s.charge>=100)play('rush');
  if(ready())spaceStudy(inventions.findIndex((_,i)=>spaceReady(i)));
  if(p===5)for(let i=0;i<3;i++)play('launch'+i);
  if(p===6&&a&&s.energy>=30)play('patch');
  if(p===7){
   if(!s.shell[2])play('shell2');
   if(s.shell[3]===0)play('strip3');
   if(!stripping())play('strip'+s.shell.indexOf(1))
  }
  if(p===8)for(let i=0;i<3;i++)play('send'+i);
  if(p===9&&a&&s.heat<27&&s.mode===0)play('mode');
  tick();
  if(accounted(s)!==MAX||s.free<0n)throw Error('ledger '+p);
  pk=pk>s.output?pk:s.output;
  if(s.phase!==p){r.push([p,s.age-prev,fmt(pk)]);pk=0n;prev=s.age}
 }
 return [r,s.phase,s.story,s.phase===10?String(MAX-s.made):progress(),s.survey,s.shell]
}
