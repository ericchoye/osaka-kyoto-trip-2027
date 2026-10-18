import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server renders the current Osaka, Kobe and Kyoto itinerary", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /2027 大阪・神戶・京都 7 天旅行計畫/);
  assert.match(html, /大興寿司 南店/);
  assert.match(html, /雌牛専門店 板前焼肉一牛 難波 道頓堀店 離れ/);
  assert.match(html, /木津市場早餐，四間現場切換/);
  assert.match(html, /Apartment Hotel 11 Namba Minami 2/);
  assert.match(html, /大國町 · 6 晚/);
  assert.match(html, /南海票種速選/);
  assert.match(html, /Rapi:t 數位票｜有座位/);
  assert.match(html, /現行成人單程 · 地鐵另 ¥190/);
  assert.doesNotMatch(html, /Apartment Hotel 11 Shinimamiya 3/);
  assert.match(html, /加入 Google 行事曆/);
  assert.match(html, /day-board-backdrop/);
  assert.match(html, /stop-thumbnail/);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton|codex-preview/i);
});

test("Kobe beef and Katsuoji plans are included with travel steps", async () => {
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  const d2 = source.match(/id: "d2"[\s\S]*?(?=\n {2}\{\n {4}id: "d3")/)?.[0] ?? "";
  const d4 = source.match(/id: "d4"[\s\S]*?(?=\n {2}\{\n {4}id: "d5")/)?.[0] ?? "";
  const d6 = source.match(/id: "d6"[\s\S]*?(?=\n {2}\{\n {4}id: "d7")/)?.[0] ?? "";

  assert.match(d2, /Steakland 神戶館・神戶牛午餐/);
  assert.match(d2, /神戸牛ステーキランチ/);
  assert.match(d2, /南京町・春節祭/);
  assert.match(d2, /JR 神戶站返回大國町/);
  assert.match(d2, /steps: \[/);
  assert.doesNotMatch(d2, /Grand Green・梅田自由活動/);
  assert.match(d4, /grenier 梅田店/);
  assert.match(d4, /Yodobashi Camera 梅田/);
  assert.match(d4, /らぁ麺 鴨と葱 梅田店/);
  assert.match(d6, /勝尾寺・達摩巡禮/);
  assert.match(d6, /箕面萱野站 8 號乘車處/);
  assert.match(d6, /勝尾寺巴士返回箕面萱野/);
  assert.match(d6, /Harukas 300 展望台/);
  assert.match(d6, /車上不能儲值/);
  assert.match(d6, /steps: \[/);
  assert.match(source, /stop-directions/);
  assert.match(source, /calendar\.google\.com\/calendar\/render/);
  assert.match(source, /stop-backups/);
  assert.match(source, /開始查一牛 2\/13 19:00 訂位/);
  assert.match(source, /搶 ふじ井/);
  assert.match(source, /焼肉割烹 YP流 宗右衛門町本店/);
  assert.match(source, /當日取號｜麺屋 猪一/);
  assert.match(source, /回飯店料理或吃熟食・整理行李/);
  assert.match(source, /新今宮 → 動物園前 → 大國町/);
  assert.match(source, /確認新飯店的行李寄放與鍋具/);
  assert.match(source, /關空快速不停今宮/);
  assert.match(source, /舊『關空ちかトク』.*已停售/);
  assert.match(source, /2027 車資與班次出發前重查/);
  assert.doesNotMatch(source, /スーパー玉出 新今宮店|Apartment Hotel 11 Shinimamiya 3/);
  assert.equal(source.match(/backdrop: "\.\/trip-images\/days\//g)?.length, 7);
  const thumbnailMap = source.match(/const stopThumbnailByTitle[\s\S]*?\n};/)?.[0] ?? "";
  assert.match(thumbnailMap, /"Steakland 神戶館・神戶牛午餐"/);
  assert.match(thumbnailMap, /"勝尾寺・達摩巡禮"/);
  const staticHtml = await readFile(new URL("../github-pages/index.html", import.meta.url), "utf8");
  assert.match(staticHtml, /<title>2027 大阪・神戶・京都 7 天旅行計畫<\/title>/);
  assert.doesNotMatch(source, /焼肉力丸|福太郎 本店|味乃家|千日前はつせ|又三郎熟成燒肉|大阪海遊館/);
});
