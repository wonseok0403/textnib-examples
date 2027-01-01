# Add an evening question with Node.js

A journal can offer a prompt before the writer types anything. Fetch the question on your server and let the editor own the entry. This example has no field for the entry.

## 1. Try the bundled response

From the repository root, use Node.js 20 or later and npm.

```sh
npm install --no-save --ignore-scripts https://textnib.com/sdk/textnib-0.9.0.tgz
node tutorials/journal.mjs
node tutorials/journal.mjs --ko
```

Once installed, both sample commands work without a network connection. The English result begins with “Remember the weather outside on a library day.” Open [journal.mjs](journal.mjs) to see the complete command. Its offline branch reads the first item from a stored response.

```js
import { sample } from "@textnib/sdk/samples";

const { data } = sample("journal", "en");
console.log(data[0].text);
```

## 2. Select a topic on your server

For an evening reminder, request a stored prompt with the `evening` topic. A real request uses API quota. This content endpoint does not generate new writing or use AI credits.

```js
import { content } from "@textnib/sdk";

export async function eveningQuestion() {
  const response = await content(process.env.TEXTNIB_API_KEY, "https://api.textnib.com", {
    kind: "journal",
    language: "en",
    mode: "sequence",
    filters: { topic: "evening" },
  });
  const text = response.data?.[0]?.text;
  if (!text) throw new Error("No question available");
  return { text, credits: response.credits ?? [] };
}
```

Configure `TEXTNIB_API_KEY` using your server’s secret manager. For a paid production deployment, register the HTTPS hostname and set `TEXTNIB_DOMAIN` on the server. Keep both settings out of your browser bundle. Only run the next command if you intend to make a live request.

```sh
node tutorials/journal.mjs --live
```

## 3. Show the question before opening the editor

Render `text` as plain text above the input. Keep any credits with the result. In the [offline app](../assets/app.js), the `journal` function updates the heading and restores the local draft separately. Keep your own endpoint authenticated and rate limited. A network error should leave the writer’s entry intact. On HTTP 429, wait for the indicated retry interval.

To advance through a sequence in a running session, keep the returned `cursor` on the server and include it with the same filters on the next call. The one-shot script always starts a new sequence. The bundled example cycles through three predefined prompts.

[TextNib SDK guide](https://textnib.com/docs/sdk?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_en&utm_content=sdk_guide) · [Python](python.md) · [MCP](mcp.md)
