/* DeepThink Service Worker
   策略：网络优先（联网时永远拿最新版并更新缓存），失败回退缓存（离线也能打开）
   每次代码更新只需改版本号，activate 时会清理旧缓存，确保用户拿到最新 */

const CACHE = 'deepthink-v1.3.0';
const ASSETS = [
  './', './index.html',
  './vendor/mammoth.min.js', './vendor/xlsx.full.min.js', './vendor/jszip.min.js', './vendor/ole2.min.js'
];

// 安装：预缓存核心页面
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// 激活：清理旧版本缓存，立即接管
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 允许页面主动跳过等待
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

// 请求拦截
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 网络探测请求：直接走网络，不缓存、不回退，真实反映联网状态
  if (url.searchParams.has('__probe')) {
    e.respondWith(fetch(req));
    return;
  }

  // 同源页面资源：网络优先，成功即更新缓存，失败回退缓存
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
  }
});
