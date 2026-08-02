import assert from "node:assert/strict";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

async function render(pathname) {
  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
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

test("renders development preview metadata", async () => {
  const response = await render("/");

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  assert.match(await response.text(), developmentPreviewMeta);
});

const routes = [
  ["/", "BEYOND"],
  ["/geforce", "FOUR CARDS"],
  ["/explorer", "THE CARD"],
  ["/geforce/rtx-5060", "RTX 5060"],
  ["/geforce/rtx-5070", "RTX 5070"],
  ["/geforce/rtx-5080", "RTX 5080"],
  ["/geforce/rtx-5090", "RTX 5090"],
  ["/compare", "COMPARE"],
  ["/technologies", "INTELLIGENT"],
  ["/shop", "VERIFY THE MARKET"],
];

for (const [pathname, expectedText] of routes) {
  test(`renders ${pathname}`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    assert.match(
      response.headers.get("content-type") ?? "",
      /^text\/html\b/i,
    );
    assert.match(await response.text(), new RegExp(expectedText, "i"));
  });
}

test("returns a not-found response for an unknown GPU", async () => {
  const response = await render("/geforce/rtx-9999");
  assert.equal(response.status, 404);
});
