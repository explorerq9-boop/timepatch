// 时拼离线缓存
// - 页面与脚本：网络优先（有网时总是最新版本，不用再手动改版本号），断网时用缓存
// - vendor 里的第三方库：缓存优先（文件名不变内容不变）
var CACHE_NAME = 'timepatch-v4';
var ASSETS_TO_CACHE = [
    './',
    './index.html',
    './app.js',
    './style.css',
    './manifest.json',
    './icon-180.png',
    './icon-192.png',
    './icon-512.png',
    './vendor/tailwind.css',
    './vendor/chart.umd.min.js',
    './vendor/Sortable.min.js'
];

self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) { return cache.addAll(ASSETS_TO_CACHE); })
            .then(function() { return self.skipWaiting(); })
    );
});

self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys().then(function(keys) {
            return Promise.all(keys.filter(function(k) { return k !== CACHE_NAME; }).map(function(k) { return caches.delete(k); }));
        }).then(function() { return self.clients.claim(); })
    );
});

function putInCache(request, response) {
    if (response && response.ok) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function(cache) { cache.put(request, copy); });
    }
    return response;
}

self.addEventListener('fetch', function(event) {
    var req = event.request;
    if (req.method !== 'GET') return;
    var url = new URL(req.url);
    if (url.origin !== location.origin) return;

    if (url.pathname.indexOf('/vendor/') !== -1) {
        event.respondWith(caches.match(req).then(function(hit) {
            return hit || fetch(req).then(function(res) { return putInCache(req, res); });
        }));
        return;
    }
    event.respondWith(
        fetch(req).then(function(res) { return putInCache(req, res); }).catch(function() {
            return caches.match(req, { ignoreSearch: true }).then(function(hit) {
                return hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined);
            });
        })
    );
});
