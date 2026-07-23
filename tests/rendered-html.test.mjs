import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the public world archive", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]+lang="zh-CN"/i);
  assert.match(html, /<title>九域方舟 · 世界观设定集<\/title>/i);
  assert.match(html, /你，就是方舟堡/);
  assert.match(html, /翠森大陆·根腐之醒/);
  assert.match(html, /信标风路/);
  assert.match(html, /雷纹回路/);
  assert.match(html, /奥里克·铸金/);
  assert.match(html, /只读设定集/);
});

test("does not expose internal editing or AI controls", async () => {
  const response = await render();
  const html = await response.text();

  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  assert.doesNotMatch(html, /登录|密码|生成剧情|同步数据|下载文件/);
  assert.doesNotMatch(html, /<textarea|contenteditable=|type="password"/i);
});
