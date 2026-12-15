const test=require('node:test')
const assert=require('node:assert/strict')
const {questions,profiles,report,sexes,ages,stage,tools}=require('../public/quiz.js')
function perfect(prof){
 return [[0,1,2],3,3,3,3,3,3,...questions(prof).slice(7).map(q=>q.key)]
}
for(const [prof,[name,,task]] of profiles.entries()){
 test('Evaluación completa de '+name,()=>{
 const q=questions(prof)
 assert.equal(q.length,15)
 assert.ok(q[13].title.includes(task)&&q[14].title.includes(task))
 for(const x of q.slice(7))assert.ok(x.choices[x.key]&&x.key!==3&&x.why)
 const r=report({prof},perfect(prof))
 assert.deepEqual([r.score,r.usage,r.access,r.knowledge,r.hits,r.xp],[100,100,100,100,8,230])
 assert.ok(r.plan[1][1].includes(task))
 })
}
test('Perfil sin acceso, sin uso ni aciertos',()=>{
 const r=report({prof:0},[[tools.length-1],0,0,0,0,0,0,...Array(8).fill(3)])
 assert.deepEqual([r.score,r.access,r.xp,r.level],[0,0,150,'Inicial'])
 assert.ok(r.plan[0][1].includes('papel'))
})
test('Los datos demográficos y el acceso no cambian el nivel',()=>{
 const a=perfect(0)
 a[0]=[tools.length-1];a[1]=0;a[2]=0
 for(const age of ages)for(const sex of sexes){
 const r=report({prof:0,age,sex},a)
 assert.equal(r.score,100);assert.equal(r.access,0)
 assert.equal(r.plan.length,4)
 }
})
test('La práctica aporta 40 puntos y los conocimientos 60',()=>{
 const a=perfect(1)
 assert.equal(report({prof:1},[...a.slice(0,7),...Array(8).fill(3)]).score,40)
 assert.equal(report({prof:1},[...a.slice(0,3),0,0,0,0,...a.slice(7)]).score,60)
})
test('Transiciones',()=>assert.deepEqual([-1,0,2,3,6,7,14,15].map(stage),[0,1,1,2,2,3,3,4]))
test('Comparativo local y descarte de archivos incompatibles',()=>{
 const {parseResult,summarize}=require('../public/compare.js')
 const csv='\uFEFF"Profesión","Nivel","Puntuación","Acceso %","Uso %","Conocimientos %","XP","Herramientas"\r\n"Derecho","Avanzado","70","78","50","88","220","Gemini"'
 const a=parseResult(csv,profiles)
 assert.deepEqual(a,['Derecho',70,78,50,88])
 assert.equal(parseResult(csv.replace('Derecho','<x>'),profiles),null)
 assert.equal(parseResult(csv.replace('78','107'),profiles),null)
 assert.deepEqual(summarize([a,['Derecho',80,80,100,88]]),[['Derecho',2,75,79,75,88]])
})