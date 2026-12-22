// Keeps the game on the device, so it opens without a connection.
// tools/build-web.mjs fills in the list: every file with its SHA-256.
// A version is stored complete or not at all, so old and new files never mix.
const FILES = {
 "version": "54d937755dd6",
 "list": {
  "index.html": "sha256-BUTjDkeJyjDhhDTm2b6cy0aHaH7TQpllopgWvg89qWY=",
  "guide.html": "sha256-G59qm8X/fDEMK4hDhGj8Zat74RqkTERJbMWERym0RBA=",
  "guide-order.webp": "sha256-e6tFothwlI8fn7MbxfpZ29BVoKIdtwe9MQ5Fg6dgAog=",
  "guide-missing.webp": "sha256-iTkWtejecnnWMnFLbXh3kyrKTKjg+CQLTSXBKPDL6cM=",
  "guide-ten.webp": "sha256-uZ7fxN5mVODSH7/GriDgo+eaThx5Ivo1VrFvtmllqPI=",
  "privacy.html": "sha256-3KBi4NTol9r0xFBKYXMpyozUE4eJyTDilu6o88s9TJY=",
  "reading.css": "sha256-opWemLPzd70dpevzzxtDAngZY37QxHsdMqxeqcVfPj0=",
  "site.webmanifest": "sha256-gZ2xU0D5EAb7VmgLy6Y7OPxjRvWYLDP1lLDKvpXo08E=",
  "icon-192.png": "sha256-wDbS1axNDo3wcy6HmfADEbjLwNU2QElEE8xXbyP74vM=",
  "icon-512.png": "sha256-/b8KdpKY5FFMljvJF9UT0FpcgBCeZFcm2mCaAYLo7hQ=",
  "icon-maskable.png": "sha256-Wq2myozznCMRinhdgU1WUYGVES+RnICVBPbaYC341tA=",
  "apple-touch-icon.png": "sha256-oc+CTI+TMvzGA2NLxv5bCjV5ar7z/33MEiSqPxEr4v4=",
  "v-634907288a/audio/he/ui/welcome.mp3": "sha256-9NIi9Py3xobSXWUFNISHvK9hXr2lkuBI+/b9fQQRRPA=",
  "v-634907288a/audio/he/ui/tap-ingredient.mp3": "sha256-7sxg+Pq2J4ZXkms+2fU9gqvjXcHhYcd1V2JahfDumi4=",
  "v-634907288a/audio/he/ui/press-ready.mp3": "sha256-Ftzto2BGwHwx4d16ZFpIBfVUOzTC/fQ2jfoQeTgrJ5Q=",
  "v-634907288a/audio/he/ui/listen-again.mp3": "sha256-iSu2g+/o0pqeaWdjyfX8+a6knVmsOP0CF/gNelFGe54=",
  "v-634907288a/audio/he/ui/remove-hint.mp3": "sha256-AlwJCjDZhKprgq3W7UB/Z6vlMmzUie+PgUUZXG1ph9g=",
  "v-634907288a/audio/he/ui/order-start.mp3": "sha256-k1GdCqPxivs5YXdNlm3l6GzYqj9T6jfKDx1pEiHPAtg=",
  "v-634907288a/audio/he/ui/and-more.mp3": "sha256-LyOCSMTCcVSyZQF/4bbAtRu9i3I4rpU1VaqC5gpUe4I=",
  "v-634907288a/audio/he/ui/and-also.mp3": "sha256-0GEdoQ3Xz99PY/fZnrnflyfruEzqDp5CtVkgjFM0Zy0=",
  "v-634907288a/audio/he/ui/order-minus-start.mp3": "sha256-eFMkEgkygFtiDbjfuShhhTR8s0LXZAyR9H1I5HP6om4=",
  "v-634907288a/audio/he/ui/but.mp3": "sha256-3MYb4AHT/ZFQbnITm144vM7oFjNCMCMFOf7Rpc2Z1ik=",
  "v-634907288a/audio/he/ui/order-minus-end.mp3": "sha256-8e2ao8GSxLOTIr7mOEWbnodIrG/9qtfq5fYo+BTFzNg=",
  "v-634907288a/audio/he/ui/order-minus-end-1f.mp3": "sha256-lrYRHtLhYMek+cxjOF6w/N7caL1HetqeKqSC81KWP3c=",
  "v-634907288a/audio/he/ui/order-minus-end-1m.mp3": "sha256-uMYlUe319sPiQ4eln6fkwgnm51gBR04NMVoU08O/1Cw=",
  "v-634907288a/audio/he/ui/order-two.mp3": "sha256-QzIfX27X2hrTG47V/sZNKQ5aT60nxgNL0Tk4NHcpjdE=",
  "v-634907288a/audio/he/ui/order-missing.mp3": "sha256-e6ob7A2IQ3PCPXkqaYCs2JqLgH79X7S+qIxEuBfw/3I=",
  "v-634907288a/audio/he/ui/missing-want.mp3": "sha256-GSFVMgF41Sx8mACORLsheLCqArv2sLvCeNDvRsNsD+M=",
  "v-634907288a/audio/he/ui/missing-have.mp3": "sha256-POq+PmDC7iizVUPwbe21rrf9TeKTgekLlmxzwpINOzg=",
  "v-634907288a/audio/he/ui/missing-end.mp3": "sha256-zGDJmORNH3rNK/3b7Puduek+SKahQZdIxV1tHHU55+I=",
  "v-634907288a/audio/he/ui/make-ten.mp3": "sha256-hXyrEzYdjQvN4Qk/1p1lr3QHTGaSd/8ObpIyF4H6jxk=",
  "v-634907288a/audio/he/ui/is-ten-f.mp3": "sha256-5JKa/9SBaAP7nSgKeM9/L9hvjII+ncev9WFkP3fCX7w=",
  "v-634907288a/audio/he/ui/is-ten-m.mp3": "sha256-mu9VGK2BOFxAMawKmjCu/uLrhDl6AstU+yLGgwShZwI=",
  "v-634907288a/audio/he/ui/together.mp3": "sha256-DL2NRfMcDfnZYIQeiMB38upfDbUpbS5iaMW7isfxzHQ=",
  "v-634907288a/audio/he/ui/lets-count.mp3": "sha256-mTctldcITm4P+dHHIITNg0gqsRqjk4ka2T12fgf6qN4=",
  "v-634907288a/audio/he/ui/on-sandwich.mp3": "sha256-kKHvP4F6FLVS91e1cDPMTJ5ZXsz7AyUJuebuOJpAKyw=",
  "v-634907288a/audio/he/ui/next-level.mp3": "sha256-uk/2bTykvoQ6BtMkVlIjWTPkrk8xhcHPrHXhw6jTCpM=",
  "v-634907288a/audio/he/ui/great-job.mp3": "sha256-epInPUvLbjjIoRQ2h9BNQB3xGpJMJmJ3pWw7iSp9NTU=",
  "v-634907288a/audio/he/ui/new-sticker.mp3": "sha256-KAyCe5Vyi3CBcwdNhAHim5gjsi3+6WVKSHjwyKpT2Gk=",
  "v-634907288a/audio/he/ui/play-again.mp3": "sha256-0/OQhDlr4bhF1Zbw3dB5EQ38aP3IxkFv3ZMqU0f3t1w=",
  "v-634907288a/audio/he/feedback/success-1.mp3": "sha256-t5FnR8LndKT+7IA+PFIX+mEPwXmbhDOOz5gjMqHBaO8=",
  "v-634907288a/audio/he/feedback/success-2.mp3": "sha256-ZNluQg8v3KS6syMnnch98g+Jf8c9Pa7tYdEOa8tmB8c=",
  "v-634907288a/audio/he/feedback/too-few.mp3": "sha256-2xHk2eMs95UW5niCw90XOT1/BTv2ai10QXMifanylnU=",
  "v-634907288a/audio/he/feedback/too-many.mp3": "sha256-ffUHPmu/FAA7t6LIIhluWlich8dBqRqPA0RhkcvVekY=",
  "v-634907288a/audio/he/feedback/try-again.mp3": "sha256-cEJHsWBnYZE7cw8ZyeBFxbQtMDaNkM2VwuCKeFOQ9cQ=",
  "v-634907288a/audio/he/feedback/wrong-food.mp3": "sha256-aZL+eP7payo96nFfvSEcqZ3ZENzDAq3pka1lKXJpViI=",
  "v-634907288a/audio/he/food/cheese.mp3": "sha256-FlbKRWeG78QUilgPdova/SSPrCljjVoS+iehJobAL0g=",
  "v-634907288a/audio/he/food/tomato.mp3": "sha256-NY6IWsiulJeJ9KfxTuIlmKeQA1n+JdyR+Uai9yKeiyM=",
  "v-634907288a/audio/he/food/egg.mp3": "sha256-Z7K59DZtNPCqiDxifdEnY+tJjP//ogYZlUSfiaEbArg=",
  "v-634907288a/audio/he/food/cucumber.mp3": "sha256-V+kEgCoCHxAVyNRhqqFSU0rPiSxNW3/FOTolJaSYAAU=",
  "v-634907288a/audio/he/food/olives.mp3": "sha256-c72HIlE+wypL5vW0qqstrxreTqhFGo3q94yg/1BnDq0=",
  "v-634907288a/audio/he/food/lettuce.mp3": "sha256-RXq8txu4E/oWH8PW43I9aEJ6J19+xZowAAtWyugkOOU=",
  "v-634907288a/audio/he/numbers/n1-f.mp3": "sha256-V1x0ICXyweGLJcxiSZlETBwrzgJdx+SSIoBdfX1Kjtw=",
  "v-634907288a/audio/he/numbers/n2-f.mp3": "sha256-6uBtACRd0jCWrfwx93poGAE6G1U48QfpscWV4LHM32w=",
  "v-634907288a/audio/he/numbers/n3-f.mp3": "sha256-TNJmm69dbIEKc+Xkg6DVO5fqIdDY6QkExn1YEKnrdJY=",
  "v-634907288a/audio/he/numbers/n4-f.mp3": "sha256-RwQ6QQ3s0iQ/d322uGf1+liFpTz+7z8DghB+Gr6eTxI=",
  "v-634907288a/audio/he/numbers/n5-f.mp3": "sha256-9IWrtqRz8xnApyN8+vm1S1DXGmReJ1Q64atsks4dL8Q=",
  "v-634907288a/audio/he/numbers/n6-f.mp3": "sha256-NfHP2dhYsGBLpdaeXZs245GebSB57rSw9wciEtz4T3Y=",
  "v-634907288a/audio/he/numbers/n7-f.mp3": "sha256-UvrDWhpRI3DZmZzuYt4p2YHMaYfBgB/1BrQeyZqnuJ8=",
  "v-634907288a/audio/he/numbers/n8-f.mp3": "sha256-jMAW4EocBwT3RjBAHKvIrWvxOM1M7VKdEVqXQ5/atTY=",
  "v-634907288a/audio/he/numbers/n9-f.mp3": "sha256-t9Li0Fnbia9FNP254GJmAVnLJUrLboScl2z53HzJ+A0=",
  "v-634907288a/audio/he/numbers/n10-f.mp3": "sha256-YpLLX4LC75DPYab7vhYBdISyUZ4U3+mVnyNzFoC0NqU=",
  "v-634907288a/audio/he/numbers/n11-f.mp3": "sha256-FH+70TQ6oKZQ8EW6b41oTXEYdvAaG+/6wA5aI4XTiw4=",
  "v-634907288a/audio/he/numbers/n12-f.mp3": "sha256-CSmZ7w/Iz/K5L6gK3OUuQ8n1HVWGKHKdW6YA5MC6IHo=",
  "v-634907288a/audio/he/numbers/n13-f.mp3": "sha256-Jv5sCHdZwk7Ed8vUHJrKFOutaUNTLSziGLDtp1GsXeQ=",
  "v-634907288a/audio/he/numbers/n14-f.mp3": "sha256-aRbS5tVY2V/dZS8OZ8yBLc9U7OXfFLT4K3U3aGoVAOg=",
  "v-634907288a/audio/he/numbers/n15-f.mp3": "sha256-uffeUxOKQhI0VsYzV2W37jQYJlVSUfbIy1KO4nG8S1g=",
  "v-634907288a/audio/he/numbers/n16-f.mp3": "sha256-8Vn3xqd5Z5xByujKuAI3ZUZ4jl0IkH3TwZiVEmtT0sw=",
  "v-634907288a/audio/he/numbers/n17-f.mp3": "sha256-1ETIAQRk13E1AWJWwYep/waVm9ErQzf+LMWUBSku2/k=",
  "v-634907288a/audio/he/numbers/n18-f.mp3": "sha256-jQ5wGvc0gSqyW/08c10xSw3k73Id4t4dIAcyNCoFqXc=",
  "v-634907288a/audio/he/numbers/n19-f.mp3": "sha256-xQ384/JDhcND5XMfB7iwxRGJGUUt0vXMXVLmznJnY30=",
  "v-634907288a/audio/he/numbers/n20-f.mp3": "sha256-zwhlAqnxHyqRpTWhZOhju3WQMDEWZ//lA5A3SYUNF5o=",
  "v-634907288a/audio/he/numbers/n1-m.mp3": "sha256-XDtOAraYazGNDTitFnvL0soBoKo+xq3LrpfRJrsf0IA=",
  "v-634907288a/audio/he/numbers/n2-m.mp3": "sha256-0I0Tbiu3gN+evIbQBsncwqtJyD62SS+r55j7X12RMIQ=",
  "v-634907288a/audio/he/numbers/n3-m.mp3": "sha256-ghp5K1n0gC2n+PHYibrBEqdu4n6snZi8ofjleDMErvQ=",
  "v-634907288a/audio/he/numbers/n4-m.mp3": "sha256-OoDHwiEt7goGUo22hFG0+xYg4aP7lU7NvzTnKALQCDk=",
  "v-634907288a/audio/he/numbers/n5-m.mp3": "sha256-z6Z2fUtF7h1U5tTL2/YT4lpvxSpGqjlFBz2u2UCY0SY=",
  "v-634907288a/audio/he/numbers/n6-m.mp3": "sha256-JW86biJcyuvncltsj7iYhpuh6/6ncbEyLuJLuM4s6Uw=",
  "v-634907288a/audio/he/numbers/n7-m.mp3": "sha256-tl8nNytPagTGmG0BynbUVwt7FhetcapP57RAZPnzu/s=",
  "v-634907288a/audio/he/numbers/n8-m.mp3": "sha256-95FpIgpZnZk1akTHfcpexfqEnahM1vgyxcVBEAnXfkw=",
  "v-634907288a/audio/he/numbers/n9-m.mp3": "sha256-OPbl4MNN/szJ+mHJRDX+kQETJKlLOe/uehJpR5ST0iw=",
  "v-634907288a/audio/he/numbers/n10-m.mp3": "sha256-1GkuQSG0Vjb+xOMSKq3dh12+1fDow3NKivsfP/Oa+/o=",
  "v-634907288a/audio/he/numbers/n11-m.mp3": "sha256-YjRa7pGbOWbr5KvpFtuw57We8YdQ6JVpdqBebk0Q3Fs=",
  "v-634907288a/audio/he/numbers/n12-m.mp3": "sha256-oP3GPUrvD1zfUutH32FGSqcODdcUCpaIkbH8X+8O6wY=",
  "v-634907288a/audio/he/numbers/n13-m.mp3": "sha256-aUNc3lWVRUg2SAsbbf6swZ3/1RarBVhANdnQYrONrnQ=",
  "v-634907288a/audio/he/numbers/n14-m.mp3": "sha256-16gPNkgsdTRh7CYuoCBgVG6Mt4Le3fXE0Aa1Xv/QvQg=",
  "v-634907288a/audio/he/numbers/n15-m.mp3": "sha256-kbIQX89nhP2hT+EqlHhNsZUDecR49M2rfov2KH5x3+s=",
  "v-634907288a/audio/he/numbers/n16-m.mp3": "sha256-mt/arrZTesspYyL6r3wuSYyxdpuif1U+6UV79ZhH2Y4=",
  "v-634907288a/audio/he/numbers/n17-m.mp3": "sha256-iEqyevWKKkffcooJ1YJWcbH00E8kX/f5MGa3oJ4d4j0=",
  "v-634907288a/audio/he/numbers/n18-m.mp3": "sha256-Vxi3e4GRAflQBF00x3qNgppCVH/SYnIVBssmHt3PbXI=",
  "v-634907288a/audio/he/numbers/n19-m.mp3": "sha256-Q/S6NeBHFFeRU8FZ0xs2UMFdSIIwva1NP5qTXECJofE=",
  "v-634907288a/audio/he/numbers/n20-m.mp3": "sha256-ODzsuEHRDwxatiAyJjHZe0/COSGxwvn0Dr8+lUPEKhk=",
  "v-634907288a/img/album.webp": "sha256-LBwAdcmEXYJ0Q1MFNmMZtC2B3sBBB0FDay/oiCgJjPE=",
  "v-634907288a/img/bg-tall.webp": "sha256-P4+EKp9EJzVJDQ1kAwxTcnr/w4RI35iy+7o/2JjB6ts=",
  "v-634907288a/img/bg-wide.webp": "sha256-yhb+M63zjrD6D5IyUeb0aJelJzU5pWQvERbaVeC96DI=",
  "v-634907288a/img/boy-think.webp": "sha256-Pxf+woi9Xc8JfrGipocSoxWvRcRU32bmfCezA8oJpQ8=",
  "v-634907288a/img/boy.webp": "sha256-dLhQ/6kn24Ekd60Qfoyy5VMmmIWQOUhi+3ZaHk2Odms=",
  "v-634907288a/img/bread.webp": "sha256-unWEEZuIttzmZD81Jq/X166qgueSJOBjZhn9J2oi9Ks=",
  "v-634907288a/img/cheese.webp": "sha256-7+2PK5UGOmqWcqotCT+a6RiISxTQAYwfTXqYrEp/KEo=",
  "v-634907288a/img/chef-win.webp": "sha256-g90GB8ahYIsrLGbbHgWp9dLXk2bBG45MyKRLFfJ279s=",
  "v-634907288a/img/chef.webp": "sha256-4XVV2cdg40ACnCzVPBZy3FkInbaSd9nO72OTFKkYs/s=",
  "v-634907288a/img/cucumber.webp": "sha256-UgEFVEdP/3iJAWK+L+cbskxNtuimiK8+Lf2afrvquj4=",
  "v-634907288a/img/egg.webp": "sha256-4weOfaWQbUXi2RJU5NFjFifWNKmUWDfSfwdTSKttXNg=",
  "v-634907288a/img/lay-cheese.webp": "sha256-6FUNzid0SH5H1NyOoJ/x9U2RiLY6JHCPOT1vsssP+Ho=",
  "v-634907288a/img/lay-cucumber.webp": "sha256-xZyg/lx2ktle92tj6RoDarX6fZBjA8xbWwzJw6qgPRs=",
  "v-634907288a/img/lay-egg.webp": "sha256-SVVI3/34TpeFKhMpdXgTaoG4vft6jF5JIn8WFo47ATE=",
  "v-634907288a/img/lay-lettuce.webp": "sha256-fXHjnjYm59wyf6S0mGqxABymlPcqHdeL7zUx9vty+nQ=",
  "v-634907288a/img/lay-olives.webp": "sha256-Eay5KjVJims3bAkDIjCmsRHYw2tiCKD7PBPkJ9FFuBE=",
  "v-634907288a/img/lay-tomato.webp": "sha256-cRDKo/v1vjhG21U5wEZbboosp2svHHvGfsrY8pI1zjE=",
  "v-634907288a/img/lettuce.webp": "sha256-cmQsgOw4tGDQ0UdY7tIyOujSMxx/LWExAXravK6Euv4=",
  "v-634907288a/img/lid.webp": "sha256-OF9tAz1GAmIQI+VOfXk3fH41HLFTXVLXbzOmcjoSgOY=",
  "v-634907288a/img/olives.webp": "sha256-geoN5A4dcaZslUQyzPRWlnXePlsuwib8MGL2FWlTaZw=",
  "v-634907288a/img/sandwich.webp": "sha256-RKnJnErnIBf8LODdYCH49llsM4aZz0doWQAoZh2lSX4=",
  "v-634907288a/img/speaker.webp": "sha256-DDpRJ2gpaJBFg6PSTqdgEumaialGLu6TIIsi7cFifTA=",
  "v-634907288a/img/star.webp": "sha256-EjzboLSANNMLHw4rTo4lRUEQlSOcKByRE0IwRlU2Qt0=",
  "v-634907288a/img/tomato.webp": "sha256-scbjC7lZMUhHIFyAJj33ApBb6BD+agF/FdwG5wqPmt4="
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
