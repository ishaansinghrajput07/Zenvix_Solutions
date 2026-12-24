import assert from "node:assert/strict";
import test from "node:test";
import app from "../app.js";

test("health and public contact validation routes are available", async (t) => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(
    () =>
      new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      }),
  );

  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const healthResponse = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthResponse.status, 200);
  assert.deepEqual(await healthResponse.json(), {
    success: true,
    status: "ok",
  });

  for (const origin of [
    "https://zenvixsolution.com",
    "https://www.zenvixsolution.com",
  ]) {
    const corsResponse = await fetch(`${baseUrl}/api/health`, {
      method: "OPTIONS",
      headers: {
        Origin: origin,
        "Access-Control-Request-Method": "GET",
      },
    });
    assert.equal(corsResponse.status, 204);
    assert.equal(corsResponse.headers.get("access-control-allow-origin"), origin);
  }

  const contactResponse = await fetch(`${baseUrl}/api/v1/contact/form`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  assert.equal(contactResponse.status, 400);
  assert.equal((await contactResponse.json()).success, false);
});
