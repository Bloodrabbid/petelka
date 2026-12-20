// Offline copy of the trainer. The network always comes first, so a new
// version shows up at once. The saved copy is used only without a connection.
const CACHE='petelka'
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
const request=event.request
if(request.method!=='GET'||new URL(request.url).origin!==location.origin)return
event.respondWith(fetch(request).then(response=>{
if(response.ok){
const copy=response.clone()
event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)))
}
return response
}).catch(async()=>await caches.match(request,{ignoreSearch:true})||(request.mode==='navigate'&&await caches.match('./'))||Response.error()))
})
