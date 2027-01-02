// Tạo bởi dong-bo.mjs, không sửa tay.
// Có mạng: lấy bản mới để sửa đổi về số liệu đến máy ngay. Mất mạng hoặc quá 2,5 giây: mở bản đã lưu.
const BAN = 'ky-vong-song-fdb3d2e3078b', TEP = ["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(BAN).then(c => c.addAll(TEP.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
// Chỉ xóa bản cũ của chính ứng dụng này: các ứng dụng khác có thể ở cùng tên miền.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ky-vong-song-') && k !== BAN).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const khoa = e.request.mode === 'navigate' ? './' : e.request;
  const kho = caches.open(BAN), luu = kho.then(c => c.match(khoa));
  const mang = fetch(e.request, {cache: 'no-cache'}).then(async r => {
    if (r.ok) await (await kho).put(khoa, r.clone());
    return r;
  });
  e.waitUntil(mang.catch(() => {}));
  e.respondWith(luu.then(cu => !cu ? mang : Promise.race([
    mang.then(r => r.ok ? r : cu, () => cu),
    new Promise(xong => setTimeout(xong, 2500, cu)),
  ])));
});
