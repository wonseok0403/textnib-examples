import { content } from "@textnib/sdk";
import { sample } from "@textnib/sdk/samples";
import { parseArgs } from "node:util";

// Run on your server. There is deliberately no input for a writer's entry.
const { values } = parseArgs({ options: { live: { type: "boolean" }, ko: { type: "boolean" } } });
const language = values.ko ? "ko" : "en";
const key = process.env.TEXTNIB_API_KEY;
if (values.live && !key) {
  console.error("Set TEXTNIB_API_KEY on the server or omit --live to use a sample.");
  process.exit(2);
}

try {
  const response = values.live
    ? await content(key, "https://api.textnib.com", {
        kind: "journal",
        language,
        mode: "sequence",
        filters: { topic: "evening" },
      })
    : sample("journal", language);
  const text = response.data?.[0]?.text;
  if (typeof text !== "string" || !text.trim()) throw new Error("No prompt");
  console.log(text);
  for (const credit of response.credits ?? []) console.log(JSON.stringify(credit));
} catch (error) {
  console.error(
    error.status === 429
      ? "Rate limit reached. Wait before trying again."
      : "Could not read a prompt. Check access and connectivity.",
  );
  process.exitCode = 1;
}
