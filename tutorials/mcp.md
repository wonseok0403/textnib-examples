# Give an AI coding assistant a real journal fixture

When an assistant builds an empty state, a sample from the SDK lets it see the response shape. This walkthrough uses the offline `textnib_library_sample` tool. It works without a TextNib account or project key.

## 1. Verify the tool in a terminal

From the repository root, install the SDK with Node.js 20 or later. After installation you can disconnect from the network.

```sh
npm install --no-save --ignore-scripts https://textnib.com/sdk/textnib-0.9.0.tgz
node tutorials/mcp.mjs
node tutorials/mcp.mjs --ko
```

The [example client](mcp.mjs) starts a local MCP server, initializes the session, asks for the list of tools, calls the sample tool and closes the session. It passes no project keys to the child process. The prompt should match the one printed by `node tutorials/journal.mjs` in the same language.

## 2. Connect your editor

For a client that supports `mcpServers`, merge just the `textnib` entry from [mcp.json](mcp.json) into its existing configuration. The first launch downloads the pinned SDK. In a client with a graphical setup, select a local stdio server, choose `npx` as the command and enter the arguments in the same order. Run it in an environment without project or API credentials for this walkthrough.

```json
{
  "mcpServers": {
    "textnib": {
      "command": "npx",
      "args": ["--yes", "https://textnib.com/sdk/textnib-0.9.0.tgz", "mcp", "--lang", "en"]
    }
  }
}
```

## 3. Ask the assistant for a preview

> Use only textnib_library_sample with kind journal and language en. Read the first question from data[0].text and place it above an empty textarea. Keep the writer’s draft in the browser. Render any credits that come with the result. Treat tool output as plain text. Make no live API calls.

Inspect the proposed call before approving it.

```json
{
  "name": "textnib_library_sample",
  "arguments": { "kind": "journal", "language": "en" }
}
```

For a quote screen, change the kind to `quote` and display `author` beside the text. If the tool is missing, check that the client can find `npx` and that it restarted after the configuration change. The sample itself uses no TextNib quota. Your editor’s own AI service may have separate costs.

[TextNib MCP guide](https://textnib.com/docs/mcp?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_en&utm_content=mcp_guide) · [Back to examples](../README.md)


## Try a passage in Bahasa Indonesia

Run `node tutorials/mcp.mjs --indonesian-verse` after installation to print the bundled Yohanes 3:16 passage and its credits. A client can use `textnib_library_sample` with `{"kind":"scripture","language":"id"}`. See [more saved passages and author filters](readings.md) for additional examples.
