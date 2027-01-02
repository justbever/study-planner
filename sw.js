const CACHE='study-planner-v5';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./calendar-enhancements.css'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('study-planner-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  const isAppPage=request.mode==='navigate'||url.pathname.endsWith('/index.html');
  if(isAppPage){
    event.respondWith((async()=>{
      const original=await caches.match(request)||await fetch(request);
      const html=await original.text();
      const injected=html.includes('calendar-enhancements.css')?html:html.replace('</head>','<link rel="stylesheet" href="./calendar-enhancements.css?v=5"></head>');
      const headers=new Headers(original.headers);
      headers.delete('content-length');
      headers.delete('content-encoding');
      headers.set('content-type','text/html; charset=utf-8');
      return new Response(injected,{status:original.status,statusText:original.statusText,headers});
    })());
    return;
  }
  event.respondWith(caches.match(request).then(response=>response||fetch(request)));
});
