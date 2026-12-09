import {createServer} from 'node:http';
import {Readable} from 'node:stream';
import app from '../dist/server/index.js';
import {openDB} from './db-local.mjs';
const args=Object.fromEntries(process.argv.slice(2).flatMap((v,i,a)=>v.startsWith('--')?[[v.slice(2).split('=')[0],v.split('=')[1]??a[i+1]]]:[]));
const port=Number(process.env.PORT||args.port||3000);
const DB=openDB(process.env.WINTER_PREVIEW_DB||':memory:');
const server=createServer(async(req,res)=>{
  try{
    const request=new Request('http://'+req.headers.host+req.url,{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:Readable.toWeb(req),duplex:'half'}:{})});
    if(request.headers.has('origin')&&new URL(request.headers.get('origin')).host===req.headers.host)request.headers.set('origin',new URL(request.url).origin);
    const response=await app.fetch(request,{DB});
    res.writeHead(response.status,Object.fromEntries(response.headers));
    if(response.body)Readable.fromWeb(response.body).pipe(res);else res.end();
  }catch{res.writeHead(500);res.end('Preview failed')}
});
server.listen(port,args.host||process.env.HOST||'0.0.0.0',()=>console.log('Preview port '+port));
