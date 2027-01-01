import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const { values } = parseArgs({ options: { ko: { type: "boolean" }, "indonesian-verse": { type: "boolean" } } });
const language = values.ko ? "ko" : "en";
const selection = values["indonesian-verse"] ? {kind: "scripture",language: "id"} : {kind: "journal",language};
const cli = fileURLToPath(new URL("../node_modules/@textnib/sdk/cli.mjs", import.meta.url));
// This example intentionally passes no project credentials or account management flags.
const server = spawn(process.execPath, [cli, "mcp", "--lang", language], {
  env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot },
  stdio: ["pipe", "pipe", "inherit"],
});
const lines = createInterface({ input: server.stdout })[Symbol.asyncIterator]();
function send(message) {
  server.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
}
async function call(id, method, params) {
  send({ id, method, params });
  for (;;) {
    const line = await lines.next();
    if (line.done) throw new Error("The MCP process closed early. Check the SDK installation.");
    const response = JSON.parse(line.value);
    if (!Object.hasOwn(response, "id")) continue;
    if (response.id !== id || response.error || response.result?.isError)
      throw new Error(`Failed ${method}`);
    return response.result;
  }
}
const timer = setTimeout(() => server.kill(), 10000);
try {
  await call(1, "initialize", {
    protocolVersion: "2025-11-25",
    capabilities: {},
    clientInfo: { name: "textnib-examples", version: "1.0.0" },
  });
  send({ method: "notifications/initialized" });
  const { tools } = await call(2, "tools/list", {});
  const name = "textnib_library_sample";
  if (!tools.some((tool) => tool.name === name)) throw new Error("Sample tool unavailable");
  const reply = await call(3, "tools/call", { name, arguments: selection });
  const sample = JSON.parse(reply.content[0].text);
  const prompt = sample.data?.[0]?.text;
  if (typeof prompt !== "string" || !prompt.trim()) throw new Error("Empty sample");
  console.log(selection.kind === "journal" ? prompt : JSON.stringify(sample.data[0]));
  for (const credit of sample.credits ?? []) console.log(JSON.stringify(credit));
} finally {
  clearTimeout(timer);
  server.stdin.end();
}
