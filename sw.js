// Avisos del panel de pisos. No guarda nada en caché: el panel siempre se carga de la web.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(_){}
  e.waitUntil(self.registration.showNotification(d.t||"Pisos Gijón",{body:d.b||"",icon:"icono-192.png",badge:"icono-192.png",tag:d.g||"pisos",data:{u:d.u||"./"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();
  const u=new URL(e.notification.data.u,self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(async cs=>{
    for(const c of cs)if(c.url.startsWith(self.registration.scope)){await c.focus();c.postMessage({ir:new URL(u).hash});return}
    return self.clients.openWindow(u)}))});
