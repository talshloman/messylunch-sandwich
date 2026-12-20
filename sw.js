// Keeps the game on the device, so it opens without a connection.
// tools/build-web.mjs fills in the list: every file with its SHA-256.
// A version is stored complete or not at all, so old and new files never mix.
const FILES = {
 "version": "8e7d455147c0",
 "list": {
  "index.html": "sha256-aJJyC/LxifKruXZeqmmgUxwBE0fO1Z2WVI/EWdYXSic=",
  "privacy.html": "sha256-I3K4k756CVODOjcignx40ldUjZJiVyj+DJB66XGgh+c=",
  "reading.css": "sha256-67Jz3rk8eHK3jCe970QnxDvrXsIKej709ypT0Jvo8L8=",
  "site.webmanifest": "sha256-gZ2xU0D5EAb7VmgLy6Y7OPxjRvWYLDP1lLDKvpXo08E=",
  "icon.svg": "sha256-5r1eQT7IvvAEjT3jjR+K2/hFg8Rp+XOHBsuW6SijNEo=",
  "icon-192.png": "sha256-qzSymXbNcXDzm8lwaVir1fe1CUz+dZMHHH+s3BTeAlI=",
  "icon-512.png": "sha256-jB28IcgKt6CnjTziSsW6q5sxfOnbmhCeqsJNaKeS7Bk=",
  "icon-maskable.png": "sha256-7mYeUV3XccDEGDqyrvM71lo6QQzYxLfeevRVLPRrP6I=",
  "apple-touch-icon.png": "sha256-Gb5GvblHJIXM7DElewIPSUhv2ALXQxZfj1rL8O1JFOk=",
  "v-79277fb437/audio/he/ui/welcome.mp3": "sha256-9NIi9Py3xobSXWUFNISHvK9hXr2lkuBI+/b9fQQRRPA=",
  "v-79277fb437/audio/he/ui/tap-ingredient.mp3": "sha256-7sxg+Pq2J4ZXkms+2fU9gqvjXcHhYcd1V2JahfDumi4=",
  "v-79277fb437/audio/he/ui/press-ready.mp3": "sha256-Ftzto2BGwHwx4d16ZFpIBfVUOzTC/fQ2jfoQeTgrJ5Q=",
  "v-79277fb437/audio/he/ui/listen-again.mp3": "sha256-s4LzVpFmYXwseB4E42ifgrON/Y8EJ0Nu/m8coYbXA4E=",
  "v-79277fb437/audio/he/ui/remove-hint.mp3": "sha256-TmgWsNliyW85rVPqIc3lMq5JpREfXoeVgZZgFll/Z/c=",
  "v-79277fb437/audio/he/ui/order-start.mp3": "sha256-k1GdCqPxivs5YXdNlm3l6GzYqj9T6jfKDx1pEiHPAtg=",
  "v-79277fb437/audio/he/ui/and-more.mp3": "sha256-LyOCSMTCcVSyZQF/4bbAtRu9i3I4rpU1VaqC5gpUe4I=",
  "v-79277fb437/audio/he/ui/and-also.mp3": "sha256-0GEdoQ3Xz99PY/fZnrnflyfruEzqDp5CtVkgjFM0Zy0=",
  "v-79277fb437/audio/he/ui/order-minus-start.mp3": "sha256-eFMkEgkygFtiDbjfuShhhTR8s0LXZAyR9H1I5HP6om4=",
  "v-79277fb437/audio/he/ui/but.mp3": "sha256-3MYb4AHT/ZFQbnITm144vM7oFjNCMCMFOf7Rpc2Z1ik=",
  "v-79277fb437/audio/he/ui/order-minus-end.mp3": "sha256-8e2ao8GSxLOTIr7mOEWbnodIrG/9qtfq5fYo+BTFzNg=",
  "v-79277fb437/audio/he/ui/order-minus-end-1f.mp3": "sha256-lrYRHtLhYMek+cxjOF6w/N7caL1HetqeKqSC81KWP3c=",
  "v-79277fb437/audio/he/ui/order-minus-end-1m.mp3": "sha256-uMYlUe319sPiQ4eln6fkwgnm51gBR04NMVoU08O/1Cw=",
  "v-79277fb437/audio/he/ui/order-two.mp3": "sha256-QzIfX27X2hrTG47V/sZNKQ5aT60nxgNL0Tk4NHcpjdE=",
  "v-79277fb437/audio/he/ui/lets-count.mp3": "sha256-mTctldcITm4P+dHHIITNg0gqsRqjk4ka2T12fgf6qN4=",
  "v-79277fb437/audio/he/ui/on-sandwich.mp3": "sha256-kKHvP4F6FLVS91e1cDPMTJ5ZXsz7AyUJuebuOJpAKyw=",
  "v-79277fb437/audio/he/ui/next-level.mp3": "sha256-uk/2bTykvoQ6BtMkVlIjWTPkrk8xhcHPrHXhw6jTCpM=",
  "v-79277fb437/audio/he/ui/great-job.mp3": "sha256-epInPUvLbjjIoRQ2h9BNQB3xGpJMJmJ3pWw7iSp9NTU=",
  "v-79277fb437/audio/he/ui/new-sticker.mp3": "sha256-KAyCe5Vyi3CBcwdNhAHim5gjsi3+6WVKSHjwyKpT2Gk=",
  "v-79277fb437/audio/he/ui/play-again.mp3": "sha256-0/OQhDlr4bhF1Zbw3dB5EQ38aP3IxkFv3ZMqU0f3t1w=",
  "v-79277fb437/audio/he/feedback/success-1.mp3": "sha256-t5FnR8LndKT+7IA+PFIX+mEPwXmbhDOOz5gjMqHBaO8=",
  "v-79277fb437/audio/he/feedback/success-2.mp3": "sha256-ZNluQg8v3KS6syMnnch98g+Jf8c9Pa7tYdEOa8tmB8c=",
  "v-79277fb437/audio/he/feedback/too-few.mp3": "sha256-2xHk2eMs95UW5niCw90XOT1/BTv2ai10QXMifanylnU=",
  "v-79277fb437/audio/he/feedback/too-many.mp3": "sha256-ffUHPmu/FAA7t6LIIhluWlich8dBqRqPA0RhkcvVekY=",
  "v-79277fb437/audio/he/feedback/try-again.mp3": "sha256-cEJHsWBnYZE7cw8ZyeBFxbQtMDaNkM2VwuCKeFOQ9cQ=",
  "v-79277fb437/audio/he/feedback/wrong-food.mp3": "sha256-aZL+eP7payo96nFfvSEcqZ3ZENzDAq3pka1lKXJpViI=",
  "v-79277fb437/audio/he/food/cheese.mp3": "sha256-FlbKRWeG78QUilgPdova/SSPrCljjVoS+iehJobAL0g=",
  "v-79277fb437/audio/he/food/tomato.mp3": "sha256-NY6IWsiulJeJ9KfxTuIlmKeQA1n+JdyR+Uai9yKeiyM=",
  "v-79277fb437/audio/he/food/egg.mp3": "sha256-Z7K59DZtNPCqiDxifdEnY+tJjP//ogYZlUSfiaEbArg=",
  "v-79277fb437/audio/he/food/cucumber.mp3": "sha256-V+kEgCoCHxAVyNRhqqFSU0rPiSxNW3/FOTolJaSYAAU=",
  "v-79277fb437/audio/he/food/olives.mp3": "sha256-c72HIlE+wypL5vW0qqstrxreTqhFGo3q94yg/1BnDq0=",
  "v-79277fb437/audio/he/food/lettuce.mp3": "sha256-RXq8txu4E/oWH8PW43I9aEJ6J19+xZowAAtWyugkOOU=",
  "v-79277fb437/audio/he/numbers/n1-f.mp3": "sha256-V1x0ICXyweGLJcxiSZlETBwrzgJdx+SSIoBdfX1Kjtw=",
  "v-79277fb437/audio/he/numbers/n2-f.mp3": "sha256-6uBtACRd0jCWrfwx93poGAE6G1U48QfpscWV4LHM32w=",
  "v-79277fb437/audio/he/numbers/n3-f.mp3": "sha256-TNJmm69dbIEKc+Xkg6DVO5fqIdDY6QkExn1YEKnrdJY=",
  "v-79277fb437/audio/he/numbers/n4-f.mp3": "sha256-RwQ6QQ3s0iQ/d322uGf1+liFpTz+7z8DghB+Gr6eTxI=",
  "v-79277fb437/audio/he/numbers/n5-f.mp3": "sha256-9IWrtqRz8xnApyN8+vm1S1DXGmReJ1Q64atsks4dL8Q=",
  "v-79277fb437/audio/he/numbers/n6-f.mp3": "sha256-NfHP2dhYsGBLpdaeXZs245GebSB57rSw9wciEtz4T3Y=",
  "v-79277fb437/audio/he/numbers/n7-f.mp3": "sha256-UvrDWhpRI3DZmZzuYt4p2YHMaYfBgB/1BrQeyZqnuJ8=",
  "v-79277fb437/audio/he/numbers/n8-f.mp3": "sha256-jMAW4EocBwT3RjBAHKvIrWvxOM1M7VKdEVqXQ5/atTY=",
  "v-79277fb437/audio/he/numbers/n9-f.mp3": "sha256-t9Li0Fnbia9FNP254GJmAVnLJUrLboScl2z53HzJ+A0=",
  "v-79277fb437/audio/he/numbers/n10-f.mp3": "sha256-YpLLX4LC75DPYab7vhYBdISyUZ4U3+mVnyNzFoC0NqU=",
  "v-79277fb437/audio/he/numbers/n11-f.mp3": "sha256-FH+70TQ6oKZQ8EW6b41oTXEYdvAaG+/6wA5aI4XTiw4=",
  "v-79277fb437/audio/he/numbers/n12-f.mp3": "sha256-CSmZ7w/Iz/K5L6gK3OUuQ8n1HVWGKHKdW6YA5MC6IHo=",
  "v-79277fb437/audio/he/numbers/n13-f.mp3": "sha256-Jv5sCHdZwk7Ed8vUHJrKFOutaUNTLSziGLDtp1GsXeQ=",
  "v-79277fb437/audio/he/numbers/n14-f.mp3": "sha256-aRbS5tVY2V/dZS8OZ8yBLc9U7OXfFLT4K3U3aGoVAOg=",
  "v-79277fb437/audio/he/numbers/n15-f.mp3": "sha256-uffeUxOKQhI0VsYzV2W37jQYJlVSUfbIy1KO4nG8S1g=",
  "v-79277fb437/audio/he/numbers/n16-f.mp3": "sha256-8Vn3xqd5Z5xByujKuAI3ZUZ4jl0IkH3TwZiVEmtT0sw=",
  "v-79277fb437/audio/he/numbers/n17-f.mp3": "sha256-1ETIAQRk13E1AWJWwYep/waVm9ErQzf+LMWUBSku2/k=",
  "v-79277fb437/audio/he/numbers/n18-f.mp3": "sha256-jQ5wGvc0gSqyW/08c10xSw3k73Id4t4dIAcyNCoFqXc=",
  "v-79277fb437/audio/he/numbers/n19-f.mp3": "sha256-xQ384/JDhcND5XMfB7iwxRGJGUUt0vXMXVLmznJnY30=",
  "v-79277fb437/audio/he/numbers/n20-f.mp3": "sha256-zwhlAqnxHyqRpTWhZOhju3WQMDEWZ//lA5A3SYUNF5o=",
  "v-79277fb437/audio/he/numbers/n1-m.mp3": "sha256-XDtOAraYazGNDTitFnvL0soBoKo+xq3LrpfRJrsf0IA=",
  "v-79277fb437/audio/he/numbers/n2-m.mp3": "sha256-0I0Tbiu3gN+evIbQBsncwqtJyD62SS+r55j7X12RMIQ=",
  "v-79277fb437/audio/he/numbers/n3-m.mp3": "sha256-ghp5K1n0gC2n+PHYibrBEqdu4n6snZi8ofjleDMErvQ=",
  "v-79277fb437/audio/he/numbers/n4-m.mp3": "sha256-OoDHwiEt7goGUo22hFG0+xYg4aP7lU7NvzTnKALQCDk=",
  "v-79277fb437/audio/he/numbers/n5-m.mp3": "sha256-z6Z2fUtF7h1U5tTL2/YT4lpvxSpGqjlFBz2u2UCY0SY=",
  "v-79277fb437/audio/he/numbers/n6-m.mp3": "sha256-JW86biJcyuvncltsj7iYhpuh6/6ncbEyLuJLuM4s6Uw=",
  "v-79277fb437/audio/he/numbers/n7-m.mp3": "sha256-tl8nNytPagTGmG0BynbUVwt7FhetcapP57RAZPnzu/s=",
  "v-79277fb437/audio/he/numbers/n8-m.mp3": "sha256-95FpIgpZnZk1akTHfcpexfqEnahM1vgyxcVBEAnXfkw=",
  "v-79277fb437/audio/he/numbers/n9-m.mp3": "sha256-OPbl4MNN/szJ+mHJRDX+kQETJKlLOe/uehJpR5ST0iw=",
  "v-79277fb437/audio/he/numbers/n10-m.mp3": "sha256-1GkuQSG0Vjb+xOMSKq3dh12+1fDow3NKivsfP/Oa+/o=",
  "v-79277fb437/audio/he/numbers/n11-m.mp3": "sha256-YjRa7pGbOWbr5KvpFtuw57We8YdQ6JVpdqBebk0Q3Fs=",
  "v-79277fb437/audio/he/numbers/n12-m.mp3": "sha256-oP3GPUrvD1zfUutH32FGSqcODdcUCpaIkbH8X+8O6wY=",
  "v-79277fb437/audio/he/numbers/n13-m.mp3": "sha256-aUNc3lWVRUg2SAsbbf6swZ3/1RarBVhANdnQYrONrnQ=",
  "v-79277fb437/audio/he/numbers/n14-m.mp3": "sha256-16gPNkgsdTRh7CYuoCBgVG6Mt4Le3fXE0Aa1Xv/QvQg=",
  "v-79277fb437/audio/he/numbers/n15-m.mp3": "sha256-kbIQX89nhP2hT+EqlHhNsZUDecR49M2rfov2KH5x3+s=",
  "v-79277fb437/audio/he/numbers/n16-m.mp3": "sha256-mt/arrZTesspYyL6r3wuSYyxdpuif1U+6UV79ZhH2Y4=",
  "v-79277fb437/audio/he/numbers/n17-m.mp3": "sha256-iEqyevWKKkffcooJ1YJWcbH00E8kX/f5MGa3oJ4d4j0=",
  "v-79277fb437/audio/he/numbers/n18-m.mp3": "sha256-Vxi3e4GRAflQBF00x3qNgppCVH/SYnIVBssmHt3PbXI=",
  "v-79277fb437/audio/he/numbers/n19-m.mp3": "sha256-Q/S6NeBHFFeRU8FZ0xs2UMFdSIIwva1NP5qTXECJofE=",
  "v-79277fb437/audio/he/numbers/n20-m.mp3": "sha256-ODzsuEHRDwxatiAyJjHZe0/COSGxwvn0Dr8+lUPEKhk="
 }
};
const NAME = 'messy-sandwich-'; // this address is shared with other games: touch only our own
const CACHE = `${NAME}${FILES.version}`;

// Takes over at once. An open page is not disturbed: it has already loaded all
// its files. Waiting for a message from the page instead is not reliable: Chrome
// sometimes never lets the waiting version in.
self.addEventListener('install', (event) => event.waitUntil(store().then(() => self.skipWaiting())));
async function store() {
  const cache = await caches.open(CACHE);
  try {
    await Promise.all(
      // A file that does not match its fingerprint fails here, and the old version stays.
      Object.entries(FILES.list).map(async ([path, integrity]) => cache.put(path, await fetch(new Request(path, { cache: 'reload', integrity })))),
    );
  } catch (e) {
    await caches.delete(CACHE);
    throw e;
  }
}

self.addEventListener('activate', (event) =>
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(NAME) && k !== CACHE).map((k) => caches.delete(k))))),
);

// Asked by the page, which reloads itself when its own version is older.
self.addEventListener('message', (event) => event.data === 'version' && event.ports[0]?.postMessage(FILES.version));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const home = new URL('./', self.location.href);
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== home.origin || !url.pathname.startsWith(home.pathname)) return;
  const path = url.pathname.slice(home.pathname.length).replace(/(^|\/)$/, '$1index.html');
  if (!Object.prototype.hasOwnProperty.call(FILES.list, path)) return;
  event.respondWith(caches.open(CACHE).then((c) => c.match(path)).then((hit) => hit || fetch(request)));
});
