// Solo se aceptan los campos necesarios del formato de exportación de NivelIA.
function parseResult(text,profiles){
 const lines=text.trim().split(/\r?\n/)
 if(lines.length!==2||!lines[0].startsWith('"Profesión","Nivel","Puntuación","Acceso %","Uso %","Conocimientos %","XP",'))return null
 const match=lines[1].match(/^"([^"]+)","[^"]+","(\d{1,3})","(\d{1,3})","(\d{1,3})","(\d{1,3})","\d+",/)
 if(!match||!profiles.some(([name])=>name===match[1]))return null
 const scores=match.slice(2).map(Number)
 if(scores.some(n=>n>100))return null
 return [match[1],...scores]
}
function summarize(rows){
 const groups=new Map()
 for(const [name,...values] of rows){
 const sums=groups.get(name)||[0,0,0,0,0]
 sums[0]++
 values.forEach((n,i)=>sums[i+1]+=n)
 groups.set(name,sums)
 }
 return [...groups].sort(([a],[b])=>a.localeCompare(b,'es')).map(([name,[count,...sums]])=>[name,count,...sums.map(v=>Math.round(v/count*10)/10)])
}
if(typeof module!=='undefined')module.exports={parseResult,summarize}