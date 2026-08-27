#!/usr/bin/env node
/**
 * Sanitize api-reference/openapi.json for Mintlify.
 *
 * Sherpa's API spec is generated from NestJS/Zod (`bun generate:api` upstream).
 * That generator emits a few JSON-Schema keywords that are NOT valid in the
 * OpenAPI 3.0 Schema Object, which makes Mintlify's strict validator reject the
 * whole file (surfacing as a misleading "must have required property '$ref'").
 *
 * This script rewrites those in place so the spec is valid OpenAPI 3.0:
 *   - remove `propertyNames`            (not allowed in OpenAPI 3.0)
 *   - `additionalProperties: {}`  ->  `additionalProperties: true`  (free-form object)
 *   - set `servers` to the public API host (the generated spec ships none)
 *
 * Re-run this every time you re-copy openapi.json from the sherpa-app monorepo.
 *
 * Usage:  node scripts/sanitize-openapi.mjs [path/to/openapi.json]
 */
import { readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2] ?? "api-reference/openapi.json";
const spec = JSON.parse(readFileSync(file, "utf8"));

let removedPropertyNames = 0;
let normalizedAdditionalProps = 0;

function walk(node) {
  if (Array.isArray(node)) {
    node.forEach(walk);
    return;
  }
  if (!node || typeof node !== "object") return;

  if ("propertyNames" in node) {
    delete node.propertyNames;
    removedPropertyNames++;
  }
  if (
    "additionalProperties" in node &&
    node.additionalProperties &&
    typeof node.additionalProperties === "object" &&
    !Array.isArray(node.additionalProperties) &&
    Object.keys(node.additionalProperties).length === 0
  ) {
    node.additionalProperties = true;
    normalizedAdditionalProps++;
  }

  for (const value of Object.values(node)) walk(value);
}

walk(spec);

// The generated spec ships no `servers`; set the public API host so the
// reference shows the right base URL and "Try it" targets production.
const API_SERVER = "https://api.sherpahq.ai";
let serversSet = false;
if (!Array.isArray(spec.servers) || spec.servers.length === 0) {
  spec.servers = [{ url: API_SERVER, description: "Production" }];
  serversSet = true;
}

writeFileSync(file, JSON.stringify(spec, null, 2) + "\n");

console.log(
  `Sanitized ${file}: removed ${removedPropertyNames} propertyNames, ` +
    `normalized ${normalizedAdditionalProps} empty additionalProperties` +
    (serversSet ? `, set servers to ${API_SERVER}` : "") +
    ".",
);
