// Only handle this project's own resources. Keep the data store independent.
const root = self.registration.scope;
const url = path => new URL(path,root).href;
const prefix = 'portal-alcala:'+root;
const shell = prefix+'ui-8.6.1';
const data = prefix+'data';
const html = url('index.html');
const json = url('respaldo_avance_alcala.json');
const assets = ['manifest.json','icon.svg','slides.js','apartamentos_page-0001_2.webp','alcala6.js','plano0.webp','plano1.webp','plano2.webp','plano3.webp'].map(url);
self.addEventListener('install', event => event.waitUntil((async()=>{
  const c=await caches.open(shell);
  const page=await fetch(html,{cache:'reload'});
  if(!page.ok||!(await page.clone().text()).includes('alcala-ui-8.6.1'))throw Error('La nueva interfaz aún no está disponible');
  await c.put(html,page);
  await Promise.all(assets.map(async a=>{
    try{const r=await fetch(a,{cache:'reload'});if(r.ok)await c.put(a,r)}catch{}
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const db=await caches.open(data);
  if(!await db.match(json)){
    const old=await caches.match(json);
    if(old)await db.put(json,old);
  }
  for(const name of await caches.keys()){
    if(name.startsWith(prefix+'ui-')&&name!==shell)await caches.delete(name);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const u=new URL(request.url); u.search='';u.hash='';
  const isPage=request.mode==='navigate'&&(u.href===html||u.href===root);
  const isData=u.href===json;
  if(!isPage&&!isData&&!assets.includes(u.href))return;
  const key=isPage?html:u.href;
  event.respondWith((async()=>{
    const c=await caches.open(isData?data:shell);
    let r;
    try{r=await fetch(request,{cache:'no-store'})}catch{}
    if(r&&r.ok){
      try{
        const valid=isData?(await r.clone().json()).apartamentos?.length===168:
          !isPage||(await r.clone().text()).includes('alcala-ui-8.6.1');
        if(valid)await c.put(key,r.clone());
      }catch{}
      return r;
    }
    const saved=await c.match(key);
    if(!saved)return r||Response.error();
    if(isData)return new Response(await saved.text(),{headers:{'Content-Type':'application/json','X-Offline':'1'}});
    return saved;
  })());
});
