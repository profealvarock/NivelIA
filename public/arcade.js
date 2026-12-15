// Música chiptune, efectos 8-bit y animaciones arcade de NivelIA.
// Todo se genera en el navegador con Web Audio: no hay archivos de audio ni conexiones externas.
const Arcade=(()=>{
 const calm=matchMedia('(prefers-reduced-motion: reduce)')
 const hz=m=>440*2**((m-69)/12)
 let ctx,master,musicBus,sfxBus,pulse,noise,timer,step=0,next=0,playing=false

 function audio(){
  if(!ctx){
   ctx=new(window.AudioContext||window.webkitAudioContext)()
   master=ctx.createGain();master.gain.value=.8;master.connect(ctx.destination)
   musicBus=ctx.createGain();musicBus.gain.value=0;musicBus.connect(master)
   sfxBus=ctx.createGain();sfxBus.connect(master)
   // Onda de pulso al 25 %, el timbre clásico de las consolas de 8 bits
   const n=32,re=new Float32Array(n),im=new Float32Array(n)
   for(let k=1;k<n;k++)re[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*.25)
   pulse=ctx.createPeriodicWave(re,im)
   noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
   const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
  }
  if(ctx.state==='suspended')ctx.resume()
  return ctx
 }

 function tone(f,t,d,g,type,bus,to){
  const o=ctx.createOscillator(),v=ctx.createGain()
  if(type==='pulse')o.setPeriodicWave(pulse);else o.type=type
  o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d)
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.005)
  v.gain.setValueAtTime(g,t+d*.6);v.gain.exponentialRampToValueAtTime(.0001,t+d)
  o.connect(v);v.connect(bus);o.start(t);o.stop(t+d+.02)
 }

 function drum(t,kind){
  if(kind==='k')return tone(150,t,.16,.55,'sine',musicBus,40)
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),v=ctx.createGain()
  const d=kind==='h'?.04:kind==='o'?.16:.13
  s.buffer=noise;f.type=kind==='s'?'bandpass':'highpass';f.frequency.value=kind==='s'?1800:7000
  v.gain.setValueAtTime(kind==='s'?.3:.1,t);v.gain.exponentialRampToValueAtTime(.0001,t+d)
  s.connect(f);f.connect(v);v.connect(musicBus);s.start(t);s.stop(t+d)
 }

 // Canción en bucle de 8 compases: La menor, Fa, Do, Sol a 128 BPM
 const sx=60/128/4
 const roots=[45,41,48,43]
 const arps=[[57,60,64,69],[57,60,65,69],[55,60,64,67],[55,59,62,67]]
 const pat=[0,1,2,3,2,1,0,1,2,3,2,1,0,1,2,3]
 const melody=[
  [[0,76,3],[3,74,1],[4,72,2],[6,74,2],[8,76,2],[10,79,2],[12,81,4]],
  [[0,77,3],[3,76,1],[4,74,2],[6,72,2],[8,69,4],[12,72,2],[14,74,2]],
  [[0,76,3],[3,74,1],[4,72,2],[6,79,2],[8,76,4],[12,72,4]],
  [[0,74,3],[3,76,1],[4,74,2],[6,71,2],[8,67,4],[12,71,2],[14,74,2]]
 ]
 function schedule(n,t){
  const bar=n>>4,s=n&15,c=bar&3
  if(s%2===0)tone(hz(roots[c]+(s%4?12:0)),t,sx*1.7,.2,'triangle',musicBus)
  tone(hz(arps[c][pat[s]]),t,sx*.8,.03,'pulse',musicBus)
  if(bar>=4)for(const[at,m,len]of melody[c])if(at===s)tone(hz(m),t,len*sx*.95,.05,'square',musicBus)
  if(s===0||s===8||(s===10&&bar%2))drum(t,'k')
  if(s===4||s===12)drum(t,'s')
  if(s%2===0)drum(t,s===14?'o':'h')
 }
 function tick(){
  if(next<ctx.currentTime)next=ctx.currentTime+.05
  while(next<ctx.currentTime+.12){schedule(step,next);next+=sx;step=(step+1)%128}
 }
 function music(on){
  try{
   if(on){
    audio();if(playing)return
    playing=true;step=0;next=ctx.currentTime+.08
    musicBus.gain.cancelScheduledValues(ctx.currentTime);musicBus.gain.setTargetAtTime(.55,ctx.currentTime,.05)
    timer=setInterval(tick,25);tick()
   }else if(playing){
    playing=false;clearInterval(timer)
    musicBus.gain.cancelScheduledValues(ctx.currentTime);musicBus.gain.setTargetAtTime(0,ctx.currentTime,.05)
   }
  }catch{}
 }
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return
  if(document.hidden)ctx.suspend();else if(playing)ctx.resume()
 })

 const fx={
  blip:[[988,.045],[1319,.07]],
  next:[[523,.06],[784,.09]],
  back:[[659,.05],[440,.08]],
  start:[[392,.06],[523,.06],[659,.06],[784,.06],[1047,.22]],
  stage:[[523,.07],[659,.07],[784,.07],[1047,.18]],
  win:[[523,.09],[659,.09],[784,.09],[1047,.12],[784,.08],[1047,.36]],
  error:[[330,.09],[220,.18]]
 }
 function sfx(kind){
  try{audio();let t=ctx.currentTime;for(const[f,d]of fx[kind]){tone(f,t,d,.07,'square',sfxBus);t+=d*.9}}catch{}
 }

 function banner(title,sub){
  if(calm.matches)return
  document.querySelector('.banner')?.remove()
  const el=document.createElement('div')
  el.className='banner';el.setAttribute('aria-hidden','true')
  el.innerHTML='<b></b><span></span>'
  el.firstChild.textContent=title;el.lastChild.textContent=sub||''
  document.body.append(el);setTimeout(()=>el.remove(),1800)
 }
 function confetti(n=70){
  if(calm.matches)return
  const box=document.createElement('div'),colors=['#ff3ea5','#00e5ff','#ffda50','#8cedbd','#8055ee']
  box.className='confetti';box.setAttribute('aria-hidden','true')
  for(let i=0;i<n;i++){
   const p=document.createElement('i')
   p.style.cssText=`left:${Math.random()*100}%;background:${colors[i%5]};--x:${Math.round((Math.random()-.5)*180)}px;--r:${Math.round(Math.random()*720-360)}deg;animation-delay:${(Math.random()*.7).toFixed(2)}s;animation-duration:${(1.8+Math.random()*1.5).toFixed(2)}s`
   box.append(p)
  }
  document.body.append(box);setTimeout(()=>box.remove(),4200)
 }
 function count(el,to,ms=1200){
  if(!el)return
  if(calm.matches){el.textContent=to;return}
  const t0=performance.now()
  const f=now=>{const k=Math.min(1,(now-t0)/ms);el.textContent=Math.round(to*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)}
  requestAnimationFrame(f)
 }
 function plus(text){
  const xp=document.querySelector('.xp');if(!xp)return
  xp.classList.remove('bump');void xp.offsetWidth;xp.classList.add('bump')
  if(calm.matches)return
  const r=xp.getBoundingClientRect(),el=document.createElement('span')
  el.className='plus';el.setAttribute('aria-hidden','true');el.textContent=text
  el.style.cssText=`left:${r.left+r.width/2}px;top:${r.bottom+4}px`
  document.body.append(el);setTimeout(()=>el.remove(),1100)
 }
 return{sfx,music,banner,confetti,count,plus}
})()
