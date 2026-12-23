var C='adi-v29';
var F=['index.html','foto-adilene2.jpg','icon-180.png','icon-192.png','quem-sou-eu.html','quiz.html','roda.html','hobby.html','desafio.html','adocao.html','passeios.html','ikigai.html','cadastro.html','area.html','prontuario.html','estudio.html','contatos.html','conteudo.html','gate.js','contador.js','style.css','manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(C).then(function(x){x.put(e.request,c)});return r}).catch(function(){return caches.match(e.request)}))});
