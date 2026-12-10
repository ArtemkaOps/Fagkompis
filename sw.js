/* Fagkompis offline support: the page and all pronunciation files are kept on the device.
   The page itself is fetched fresh when there is internet, so updates arrive at once. */
const CACHE = "fagkompis-v3";
const CATS = ["aut","dok","ekm","ele","ene","ins","led","maa","pne","reg","sik","tav","teo","ver","vern"];
const CORE = ["./", "index.html", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png",
  ...CATS.map(c => "audio/" + c + ".mp3"), ...CATS.map(c => "audio/en-" + c + ".mp3")];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // the page: network first, so a new version shows at once; the saved copy when offline
  if (req.mode === "navigate" || (url.origin === location.origin && url.pathname.endsWith("/index.html"))) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put("index.html", copy));
      return res;
    }).catch(() => caches.match("index.html")));
    return;
  }

  // audio: answer from the saved file; a seek inside it (Range request) is cut from the saved copy
  if (url.origin === location.origin && url.pathname.includes("/audio/")) {
    e.respondWith(caches.match(url.pathname.slice(url.pathname.indexOf("audio/"))).then(hit => {
      if (!hit) return fetch(req);
      const range = req.headers.get("range");
      if (!range) return hit;
      return hit.arrayBuffer().then(buf => {
        const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
        const start = m[1] ? +m[1] : 0, end = m[2] ? +m[2] : buf.byteLength - 1;
        return new Response(buf.slice(start, end + 1), { status: 206, headers: {
          "Content-Type": "audio/mpeg", "Content-Range": `bytes ${start}-${end}/${buf.byteLength}`,
          "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
      });
    }));
    return;
  }

  // icons, manifest and fonts: saved copy first, refreshed in the background
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok || res.type === "opaque") c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
