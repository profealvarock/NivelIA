const $=s=>document.querySelector(s)
const icon=(n,k=20)=>`<svg aria-hidden="true" width="${k}" height="${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</svg>`
const art=(n,k=28)=>`<img src="art/${n}.svg" alt="" width="${k}">`
const blank=()=>({i:-1,p:{prof:null,age:'',sex:''},a:[],draft:null})
const key='nivelia-v1'
let state=blank(),sound=false,tune=false
try{
 const prev=JSON.parse(sessionStorage.getItem(key))
 if(prev&&Number.isInteger(prev.i)&&prev.i>=-1&&prev.i<=15&&Array.isArray(prev.a)&&prev.a.length===Math.max(0,prev.i)&&
 [null,...profiles.keys()].includes(prev.p.prof)&&['',...ages].includes(prev.p.age)&&['',...sexes].includes(prev.p.sex))state=prev
 sound=sessionStorage.getItem('nivelia-audio')==='1'
 tune=sessionStorage.getItem('nivelia-music')==='1'
}catch{}
function save(){try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}}
function play(kind='blip'){if(sound)Arcade.sfx(kind)}
function audio(){
 const set=(el,on,ico,title)=>{el.innerHTML=icon(ico,19);el.title=title;el.setAttribute('aria-label',title);el.setAttribute('aria-pressed',on);el.classList.toggle('off',!on)}
 set($('#audio'),sound,sound?'Volume2':'VolumeX',sound?'Silenciar efectos':'Activar efectos de sonido')
 set($('#music'),tune,'Music',tune?'Pausar música':'Activar música arcade')
}
$('#audio').onclick=()=>{sound=!sound;audio();play();try{sessionStorage.setItem('nivelia-audio',sound?'1':'0')}catch{}}
$('#music').onclick=()=>{tune=!tune;audio();Arcade.music(tune);try{sessionStorage.setItem('nivelia-music',tune?'1':'0')}catch{}}
// Los navegadores solo permiten sonar tras una interacción: si la música quedó activada, arranca con el primer toque
if(tune)addEventListener('pointerdown',e=>{if(tune&&!e.target.closest('#music'))Arcade.music(true)},{once:true})
audio()
const dialog=$('#dialog')
function modal(title,body){
 dialog.innerHTML=`<div class="row"><h2 id="dialogTitle">${title}</h2><button class="plain" id="close" aria-label="Cerrar">${icon('X')}</button></div>${body}`
 $('#close').onclick=()=>dialog.close()
 dialog.showModal()
}
$('#help').innerHTML=icon('CircleHelp',19)+'<span>Cómo funciona</span>'
$('#help').onclick=()=>modal('Cómo funciona',`<p>Elige tu profesión y completa 15 preguntas a tu ritmo. Puedes volver a las preguntas anteriores antes de finalizar.</p>
<ol><li><b>Acceso y uso.</b> Describe tus herramientas y hábitos. Estas siete preguntas no tienen respuestas correctas.</li>
<li><b>Desafíos.</b> Resuelve seis preguntas de conocimientos y dos situaciones de tu área.</li>
<li><b>Resultados.</b> Revisa tus aciertos, desbloquea insignias y llévate un plan de práctica.</li></ol>
<p>Ganas 10 XP por respuesta y 10 XP adicionales por acierto al finalizar. Puedes conseguir hasta 230 XP. Estos puntos de juego son independientes de tu nivel.</p>`)
$('#privacy').onclick=()=>modal('Privacidad',`<p>Esta aplicación procesa tus respuestas en el navegador. No las envía a un servidor ni utiliza servicios de IA externos.</p><p>El progreso se guarda en esta pestaña si tu navegador lo permite. Puedes borrar la sesión con el botón de abajo. Los archivos que descargues quedan bajo tu control.</p><p>La edad es opcional. La edad y el sexo solo se usan para personalizar un ejercicio de detección de sesgos. Se omiten del CSV y aparecen en tu plan impreso.</p><button class="secondary" id="clear">Borrar sesión</button>`)
$('#method').onclick=()=>modal('Cómo se calcula tu nivel',`<p><b>60 % conocimientos + 40 % uso cotidiano.</b> Se redondea el resultado final a una escala de 0 a 100.</p><p>Los ocho desafíos valen lo mismo. Las cuatro preguntas de uso suman de 0 a 3 puntos cada una según la frecuencia, variedad, instrucciones y revisión declaradas.</p><p>El acceso se muestra aparte. Se suman hasta tres herramientas, la disponibilidad y el apoyo, con un máximo de nueve puntos. El acceso, la edad y el sexo no modifican tu nivel.</p><p>Inicial 0–19 · Explorador 20–39 · Practicante 40–59 · Avanzado 60–84 · Referente 85–100.</p><p>Es una autoevaluación orientativa, sin validación psicométrica ni fines de selección laboral.</p>`)
function confirmReset(){
 modal('¿Borrar esta evaluación?','<p>Se perderán las respuestas y los puntos de esta sesión.</p><div class="buttons"><button class="secondary" id="cancel">Cancelar</button><button class="primary" id="reset">Borrar y volver</button></div>')
 $('#cancel').onclick=()=>dialog.close()
 $('#reset').onclick=()=>{dialog.close();state=blank();try{sessionStorage.removeItem(key)}catch{}render()}
}
dialog.addEventListener('click',e=>{if(e.target.id==='clear')confirmReset()})
const hero=`<section class="hero panel">
<div class="land"></div><div class="intro">
<h1>Descubre tu nivel de <span>IA</span></h1>
<p>Pon a prueba tus conocimientos de inteligencia artificial y recibe recomendaciones para tu profesión.</p>
<div class="meta"><span>${icon('ListChecks',19)}15 preguntas</span><span>${icon('Clock3',17)}5 min</span><span>${art('cup',21)}Hasta 230 XP</span></div>
</div></section>`
function route(){
 const pos=stage(state.i)
 return `<aside><section class="panel route"><h2>${icon('Flag',23)}Tu recorrido</h2>
 <ol>${steps.map((label,n)=>`<li ${pos===n?'aria-current="step"':''} class="${pos===n?'current':pos>n?'done':''}"><span class="node">${n<pos?icon('Check',17):n+1}</span><span>${label}</span>${pos===n?'<i></i>':pos<n?icon('Lock',15):''}</li>`).join('')}</ol>
 <div class="gift">${art('chest',48)}<div><b>Recompensa final</b><p>Tu nivel de IA y un plan personalizado.</p></div></div></section>
 ${state.i>=0?'<button class="plain restart" id="restart">'+icon('RotateCcw',15)+' Reiniciar evaluación</button>':''}</aside>`
}
function select(id,label,list,req=false){
 const empty=req?`<option value="" disabled ${state.p[id]?'':'selected'}>Selecciona</option>`:'<option value="">Prefiero no decirlo</option>'
 return `<label>${label} ${req?'':'<small>(opcional)</small>'}<span class="select"><select id="${id}" ${req?'required':''}>${empty}${list.map(v=>`<option ${state.p[id]===v?'selected':''}>${v}</option>`).join('')}</select>${icon('ChevronDown',17)}</span></label>`
}
function profile(){
 const cur=state.p.prof
 return `<section class="panel form"><h2>${art('user',28)}Crea tu perfil</h2>
 <div class="row prompt"><b>¿Cuál es tu profesión?</b><button class="plain more" id="more">Más profesiones ${icon('ChevronDown',16)}</button></div>
 <div class="grid" role="group" aria-label="Profesión">${profiles.map(([name,pic],n)=>n<8||cur===n?`<button data-prof="${n}" aria-pressed="${cur===n}" class="job ${!pic?'wide':''}" style="--d:${n%9}">${pic?art(pic,34):icon('BriefcaseBusiness',24)}${name}</button>`:'').join('')}</div>
 <div class="fields">${select('age','Rango de edad',ages)}${select('sex','Sexo',sexes,true)}</div>
 <p class="error" role="alert" hidden></p>
 <button class="primary start ${cur!==null&&state.p.sex?'ready':''}" id="start">Comenzar reto ${icon('ArrowRight')}</button>
 <div class="safe">${icon('ShieldCheck',15)} Tus respuestas se quedan en este dispositivo.</div></section>`
}
function pick(n){
 if(state.p.prof!==n)state.draft=null
 state.p.prof=n;save();render(false)
 $('[data-prof="'+n+'"]').focus({preventScroll:true})
}
function bindProfile(){
 document.querySelectorAll('[data-prof]').forEach(b=>b.onclick=()=>{pick(+b.dataset.prof);play()})
 $('#more').onclick=()=>{
 modal('Más profesiones',`<div class="joblist">${profiles.slice(8).map(([n],i)=>`<button data-extra="${i+8}">${n} ${icon('ArrowRight',16)}</button>`).join('')}</div>`)
 dialog.querySelectorAll('[data-extra]').forEach(b=>b.onclick=()=>{dialog.close();pick(+b.dataset.extra);play()})
 }
 for(let k of ['age','sex'])$('#'+k).onchange=e=>{state.p[k]=e.target.value;save();$('#start').classList.toggle('ready',state.p.prof!==null&&!!state.p.sex)}
 $('#start').onclick=()=>{
 const noJob=state.p.prof===null
 if(noJob||!state.p.sex){
 const e=$('.error')
 e.textContent=noJob?'Selecciona una profesión para comenzar.':'Selecciona tu sexo para comenzar.'
 e.hidden=false;e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake')
 play('error');(noJob?$('.job'):$('#sex')).focus();return
 }
 state.i=0;play('start');save();render()
 Arcade.banner('READY?','Nivel 1 · '+steps[1])
 }
}
function question(q){
 const {i}=state
 return `<section class="panel form question">
 <div class="row"><b class="section">${steps[stage(i)]}</b><span class="count">Pregunta ${i+1} de 15</span></div>
 <div class="meter"><div style="width:${i/15*100}%" data-to="${(i+1)/15*100}%"></div></div>
 <h1>${q.title}</h1>
 <p class="hint">${q.multi?'Selecciona todas las que correspondan.':i<7?'Elige la opción que mejor describa tu situación.':'Elige una respuesta.'}</p>
 <div class="answers ${q.multi?'multiple':''}" role="group" aria-label="Respuestas">${q.choices.map((x,j)=>`<button class="choice" data-choice="${j}" style="--d:${j}"><span></span>${x}</button>`).join('')}</div>
 <div class="buttons"><button class="plain" id="back">${icon('ArrowLeft',18)} Atrás</button>
 <button class="primary" id="next">${i===14?'Ver resultados':'Continuar'} ${icon('ArrowRight')}</button></div></section>`
}
function bindQuestion(q){
 const choices=document.querySelectorAll('[data-choice]')
 function mark(){
 const d=state.draft
 $('#next').disabled=q.multi?!d?.length:d==null
 choices.forEach((el,j)=>{
 const on=q.multi?d?.includes(j):d===j
 el.setAttribute('aria-pressed',!!on)
 el.firstElementChild.innerHTML=on?icon('Check',16):q.multi?'':'ABCD'[j]
 })
 }
 choices.forEach((el,j)=>el.onclick=()=>{
 if(q.multi){
 const last=tools.length-1,prev=state.draft||[]
 state.draft=prev.includes(j)?prev.filter(v=>v!==j):j===last?[j]:[...prev.filter(v=>v!==last),j]
 }else state.draft=j
 mark();save();play()
 })
 mark()
 $('#back').onclick=()=>{state.i--;if(state.i>=0)state.draft=state.a.pop();save();play('back');render()}
 $('#next').onclick=()=>{
 state.a.push(state.draft);state.draft=null;state.i++;save()
 const st=stage(state.i),up=st!==stage(state.i-1)
 play(state.i===15?'win':up?'stage':'next');render()
 Arcade.plus('+10 XP')
 if(state.i===15){
 const r=report(state.p,state.a)
 Arcade.banner('STAGE CLEAR!','Nivel '+r.level);Arcade.confetti()
 if(r.hits)setTimeout(()=>Arcade.plus('+'+r.hits*10+' XP'),900)
 }else if(up)Arcade.banner('NIVEL '+st,steps[st])
 }
}
function results(r,q){
 return `<section class="panel summary"><div class="land"></div>
 <div class="row"><span class="section">${art('cup',26)} Reto completado</span><b>${profiles[state.p.prof][0]}</b></div>
 <div class="scoreline"><div class="dial" style="--pct:${r.score}%"><strong><span id="score">${r.score}</span><small>/100</small></strong></div>
 <div><div>Tu nivel de IA</div><h1>${r.level}</h1><p>${r.hits} de 8 aciertos · ${r.xp} XP</p></div></div>
 <div class="badges">${r.badges.map((b,j)=>`<span style="--d:${j}">${art('star',18)}${b}</span>`).join('')}</div>
 </section>
 <div class="layout report"><div>
 <section class="panel form plan"><h2>${art('chest',32)}Tu plan de práctica</h2>
 ${r.plan.map(([t,v],j)=>`<article><span class="node">${j+1}</span><div><b>${t}</b><p>${v}</p></div></article>`).join('')}
 <div class="practice"><b>Instrucción para practicar</b><p id="example">${r.example}</p><button class="plain more" id="copy">Copiar instrucción</button></div>
 </section>
 <section class="panel form review"><h2>Revisa tus desafíos</h2>${q.slice(7).map((x,j)=>`<details><summary><span class="${r.correct[j]?'good':'bad'}">${icon(r.correct[j]?'CircleCheck':'CircleX',20)}</span>${x.title}${icon('ChevronDown',17)}</summary><p><b>Tu respuesta${r.correct[j]?' es correcta':''}</b> · ${x.choices[state.a[j+7]]}</p>${r.correct[j]?'':'<p><b>Respuesta correcta</b> · '+x.choices[x.key]+'</p>'}<p>${x.why}</p></details>`).join('')}</section>
 </div>
 <aside><section class="panel route"><h2>${icon('ChartNoAxesColumn')}Por área</h2>
 ${[['Conocimientos',r.knowledge],['Uso cotidiano',r.usage],['Acceso y apoyo',r.access]].map(([t,n])=>`<div class="stat"><div class="row"><b>${t}</b><b>${n}%</b></div><div class="meter"><div style="width:${n}%"></div></div></div>`).join('')}
 <p>El acceso se mide por separado y no cambia tu nivel.</p><p><b>Herramientas</b><br>${r.chosen.join(', ')}</p>
 <p class="fine">Evaluación orientativa basada en tus respuestas.</p>
 </section><div class="exports"><button class="primary" id="print">${icon('Printer',18)} Imprimir / PDF</button><button class="secondary" id="csv">${icon('Download',18)} Descargar CSV</button><button class="plain restart" id="restart">${icon('RotateCcw',16)} Hacer otro intento</button></div></aside></div>`
}
function download(r,q){
 const row=arr=>arr.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')
 const labels=['Profesión','Nivel','Puntuación','Acceso %','Uso %','Conocimientos %','XP',...q.map(x=>x.title)]
 labels.splice(7+13,2,'Caso de la profesión','Plantilla de la profesión')
 const data=[profiles[state.p.prof][0],r.level,r.score,r.access,r.usage,r.knowledge,r.xp,r.chosen.join(' | '),...state.a.slice(1).map((v,i)=>q[i+1].choices[v])]
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\uFEFF'+row(labels)+'\r\n'+row(data)],{type:'text/csv;charset=utf-8'}))
 a.download='NivelIA-'+Date.now()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function render(move=true,anim=move){
 const main=$('#main'),i=state.i
 const q=i<0?null:questions(state.p.prof)
 const r=i===15?report(state.p,state.a):null
 $('#total').textContent=(r?r.xp:state.a.length*10)+' XP'
 main.classList.toggle('enter',anim)
 main.innerHTML=r?results(r,q):`${i<0?hero:`<div class="context">${art('bot',36)}${profiles[state.p.prof][0]}</div>`}<div class="layout">${i<0?profile():question(q[i])}${route()}</div>`
 if(i<0)bindProfile()
 else{
 $('#restart').onclick=confirmReset
 if(r){
 $('#copy').onclick=async()=>{
 const btn=$('#copy')
 try{await navigator.clipboard.writeText(r.example);btn.textContent='Instrucción copiada'}
 catch{const sel=getSelection();sel.selectAllChildren($('#example'));btn.textContent='Usa la opción Copiar de tu dispositivo'}
 }
 $('#csv').onclick=()=>download(r,q);$('#print').onclick=()=>window.print()}
 else bindQuestion(q[i])
 }
 const bar=$('.question .meter>div')
 if(bar)requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.width=bar.dataset.to))
 if(r&&anim)Arcade.count($('#score'),r.score)
 if(move){window.scrollTo(0,0);main.focus({preventScroll:true})}
}
render(false,true)
$('#compare').onclick=()=>{
 modal('Comparar resultados',`<p>Elige los CSV originales de NivelIA que te hayan compartido. El análisis se realiza en este dispositivo. Cada archivo válido cuenta como un intento.</p>
 <input type="file" id="files" multiple accept=".csv" aria-label="Seleccionar resultados CSV">
 <div id="comparison" aria-live="polite"></div>`)
 $('#files').onchange=async e=>{
 const files=Array.from(e.target.files)
 const output=$('#comparison')
 output.textContent='Leyendo archivos…'
 const valid=[]
 for(const file of files){
 if(file.size>50000)continue
 try{const row=parseResult(await file.text(),profiles);if(row)valid.push(row)}catch{}
 }
 const groups=summarize(valid)
 const headers=['Profesión','Intentos','Nivel / 100','Acceso %','Uso %','Conocimientos %']
 output.innerHTML=`<p>Intentos válidos · ${valid.length} de ${files.length}</p>`+(valid.length?`<p>Promedios por profesión</p><div class="table" tabindex="0"><table><thead><tr>${headers.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${groups.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div><p>Un mismo participante puede aparecer en varios archivos. Interpreta los promedios como una descripción del grupo.</p><button class="secondary" id="combined">Descargar comparativo</button>`:'<p>Elige archivos CSV descargados directamente del cuestionario.</p>')
 if(valid.length)$('#combined').onclick=()=>{
 const url=URL.createObjectURL(new Blob(['\uFEFF'+[headers,...groups].map(r=>r.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
 const link=document.createElement('a');link.href=url;link.download='Comparativo-NivelIA.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
 }
 }
}