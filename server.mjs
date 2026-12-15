import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const port=Number(process.env.PORT||5173)
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'}
createServer(async(req,res)=>{
 try{
 const path=req.url.split('?')[0]
 const file=path==='/'?'/index.html':path
 if(!/^\/(art\/)?[\w-]+\.(html|css|js|svg)$/.test(file))throw Error()
 const data=await readFile(new URL('./public'+file,import.meta.url))
 res.writeHead(200,{'Content-Type':types[extname(file)]+'; charset=utf-8','Cache-Control':'no-store'})
 res.end(data)
 }catch{res.writeHead(404);res.end('404')}
}).listen(port,'127.0.0.1',()=>console.log('NivelIA en http://127.0.0.1:'+port))