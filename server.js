const http=require('http'),https=require('https');
const TARGET=process.env.TARGET||'https://api.auus97.cc.cd';
const MAGPIE='https://magpie.auus97.cc.cd';
const port=process.env.PORT||3000;
http.createServer((req,res)=>{
  const magpie=req.url.startsWith('/magpie/v1/');
  if(req.url=='/'||req.url=='/health')return res.end('ok');
  if(!magpie&&!req.url.startsWith('/v1/')&&req.url!=='/health'){res.writeHead(404);return res.end('not found');}
  const u=new URL(magpie?MAGPIE+req.url.slice(7):TARGET+req.url);
  const headers={...req.headers,host:u.host};
  delete headers['content-length'];
  const r=https.request(u,{method:req.method,headers},up=>{
    res.writeHead(up.statusCode,up.headers);up.pipe(res);
  });
  r.on('error',e=>{if(!res.headersSent)res.writeHead(502);res.end('bad gateway');});
  req.pipe(r);
}).listen(port,()=>console.log('relay on',port,'->',TARGET));
