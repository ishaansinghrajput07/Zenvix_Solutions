import assert from "node:assert/strict";
import test from "node:test";
import { resolveApiBaseUrl } from "../src/services/apiBaseUrl.js";

test("production uses the same-origin API when configuration is missing", () => {
  assert.equal(resolveApiBaseUrl(undefined, true), "/api");
});

test("production replaces loopback API URLs with the same-origin API", () => {
  assert.equal(resolveApiBaseUrl("http://localhost:8000/api", true), "/api");
  assert.equal(resolveApiBaseUrl("http://127.0.0.1:5000/api", true), "/api");
});

test("production preserves a configured public API URL", () => {
  assert.equal(
    resolveApiBaseUrl("https://api.example.com/api", true),
    "https://api.example.com/api",
  );
});

test("development keeps its local default and configured URL", () => {
  assert.equal(
    resolveApiBaseUrl(undefined, false),
    "http://localhost:5000/api",
  );
  assert.equal(
    resolveApiBaseUrl("http://localhost:8000/api", false),
    "http://localhost:8000/api",
  );
});
