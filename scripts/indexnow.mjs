// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver; Bing also feeds ChatGPT search and DuckDuckGo)
// that the site's pages changed. Run after a deploy that adds or changes pages: node scripts/indexnow.mjs
// The key is public by design: it's served at /<key>.txt to prove the site owns it.
const host = "savvo.oxvishall.xyz";
const key = "6e0a199f720f47009eb75cc8e6390a9e";
const sitemap = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
