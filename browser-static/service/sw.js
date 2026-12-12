const appRoot=new URL('../',self.location.href);
importScripts(new URL('uv/uv.bundle.js',appRoot).href);
importScripts(new URL('uv/uv.config.js',appRoot).href);
importScripts(new URL('uv/uv.sw.js',appRoot).href);
const uv=new UVServiceWorker();

self.addEventListener('install',event=>{
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate',event=>{
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch',event=>{
  if(uv.route(event))event.respondWith(uv.fetch(event));
});
