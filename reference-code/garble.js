// A corrupted character display. Its changing pixels must not consume market randomness.
function drawGarble(){
 const c=$('noise'),g=c.getContext('2d',{alpha:false});
 const scale=Math.min(devicePixelRatio||1,2,2400/Math.max(c.clientWidth,c.clientHeight));
 const w=c.width=Math.max(1,Math.ceil(c.clientWidth*scale)),h=c.height=Math.max(1,Math.ceil(c.clientHeight*scale));
 const size=Math.max(10,Math.round((narrow.matches?13:16)*scale)),pitch=size+1;
 g.font=`bold ${size}px Consolas,"Courier New",monospace`;
 g.textBaseline='top';
 const step=g.measureText('M').width,cols=Math.ceil(w/step)+10;
 const glyphs='!7?0|[9]$03=C:¥F%1/2\\*+<#~;>8@x_^}{≡▒░▓█▄▀';
 const colors=['#399863','#6de894','#4bbc77','#7aef9a','#4bbe75'];
 let seed=(s.age+47)*1693+(options.steady?0:s.step),last=-Infinity;
 const rand=n=>Math.floor((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296*n);
 function paint(now){
  if(now-last>=105){
   last=now;
   g.fillStyle='#020904';g.fillRect(0,0,w,h);
   const tear=rand(h);
   for(let y=-Math.floor(size/3);y<h;y+=pitch){
    const stripe=Math.abs(y-tear)<2*pitch,stuck=rand(8)===0;
    const x=-rand(stripe?8*step:step);
    let row='';
    for(let i=0;i<cols;i++){
     const glyph=glyphs[rand(glyphs.length)],run=rand(stuck?4:36)===0?2+rand(9):1;
     row+=glyph.repeat(run);i+=run-1
    }
    g.fillStyle=stripe?'#9cffb2':colors[rand(colors.length)];
    g.fillText(row,x,y);
    if(rand(5)===0){
     const at=rand(cols),len=2+rand(9);
     g.fillRect(x+at*step,y,len*step,pitch);
     g.fillStyle='#021008';g.fillText(row.slice(at,at+len),x+at*step,y)
    }
   }
   if(!options.steady)g.drawImage(c,0,tear,w,Math.min(size,h-tear),size*2,tear,w,Math.min(size,h-tear))
  }
  if(!options.steady&&!options.motion)frame=requestAnimationFrame(paint)
 }
 paint(performance.now())
}
