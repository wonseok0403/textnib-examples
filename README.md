# TextNib examples

[한국어](README.ko.md) · [Try the journal API](https://textnib.com/catalog/journal?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_en&utm_content=catalog_a)

## Get a verse as JSON without a key

```sh
curl -fsS 'https://api.textnib.com/examples/scripture?language=en&book_id=JHN&chapter=3&verse=16'
```

This returns a saved example from the World English Bible. Keep `data[0]` and its source in `credits[0]` together. You can also open the JSON in your browser.

[Get John 3:16 as JSON](https://api.textnib.com/examples/scripture?language=en&book_id=JHN&chapter=3&verse=16) · [Two random quotes](https://api.textnib.com/examples/quote?language=en&mode=random&count=2) · [Yohanes 3:16](https://api.textnib.com/examples/scripture?language=id&book_id=JHN&chapter=3&verse=16)

**Need another verse or a specific author?** [Get a free API key](https://textnib.com/signup?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_en) and call `POST https://api.textnib.com/v1/content` from your server. Personal projects get 1,000 calls per month, up to 30 per hour. No card required.

With Node.js, try `npx --yes @textnib/sdk@0.9.0 sample scripture --lang id` without cloning this repository. For two results with sources, run `node tutorials/readings.mjs web` or `node tutorials/readings.mjs author` in this folder. [More JSON, SDK and MCP examples](tutorials/readings.md).

## Add a daily Bible verse at Manila midnight

Open [verse.html](verse.html) locally to switch dates and time zones. This offline file rotates three verses. [Copy HTML or React](tutorials/midnight.md) or [publish a free personal widget](https://textnib.com/widgets?kind=scripture&lang=en&theme=paper&day=0&tz=Asia%2FManila&utm_source=github&utm_medium=referral&utm_campaign=tn_developers_en&utm_content=widget_a) on your own schedule, without a backend.

## More offline examples

Build the first screen of a journal, a quote reader or a daily widget. Download the [example ZIP](https://github.com/wonseok0403/textnib-examples/archive/refs/heads/main.zip), extract it and **open `index.html`**. The three demos work offline. No installation, account or API key is required.

![The journal example with a prompt and an entry typed on the device](assets/journal-preview.jpg)

| Try it | What to do | What to look for |
| --- | --- | --- |
| Journal | Select **Next prompt**, write a line, then choose **Save entry**. | Return to the same date, language and prompt. The entry stays in this browser until you delete it or clear site data. |
| Quotes | Choose **Next quote** and **Copy with author**. | The author travels with the text. If clipboard access is unavailable, copy the selected text manually. |
| Daily widget | Compare today and tomorrow. Switch the theme and copy the HTML. | The snippet uses the visitor’s local date. The preview date does not get baked into the embed. |

The samples use three journal prompts and three quotations per language. Choose **한국어** or **English** in the header. The [hosted journal demo](https://textnib.com/catalog/journal?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_en&utm_content=catalog_a) has five sample prompts per supported demo language.

## Add the daily widget to a page

Place `embed.html` beside the page that will display it. It contains its own styles and three rotating prompts per language. The widget updates at local midnight and checks the date again when the tab becomes visible. Use the generated snippet or paste this next to the file.

```html
<iframe src="embed.html?lang=en&amp;theme=paper" title="Daily question"
  width="100%" height="320" sandbox="allow-scripts" style="border:0"></iframe>
```

For a managed schedule, try the [TextNib widget designer](https://textnib.com/widgets?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_en&utm_content=widget_a).

## Connect a real project

| Guide | You will build |
| --- | --- |
| [Node.js](tutorials/node.md) | A server function that reads an evening prompt and keeps the writer’s entry out of the request. |
| [Python](tutorials/python.md) | A small command that validates the result and handles missing credentials or a rate limit. |
| [MCP](tutorials/mcp.md) | An assistant workflow that retrieves a bundled question through a local MCP tool. |

The tutorials use the published TextNib SDK. Installation needs a network connection. Running the bundled sample afterwards works offline. Live API requests require an explicit `--live` flag and a server-side key. To check the browser fixtures with Node.js 20 or later, run `npm test` from this folder.

## Privacy and reuse

The examples contain no analytics. The journal keeps unsaved drafts in the current page and writes to local storage only when you choose Save. Local storage is unencrypted, can be cleared and may be unavailable for local files or in private browsing. Use invented entries for testing. A device shared with other people is a poor place for sensitive notes.

The bundled examples are for evaluation. Keep quote attribution and any source notices attached. No general license to redistribute TextNib content, branding or artwork is granted here. See the [usage policy](https://textnib.com/usage) and [plans](https://textnib.com/pricing) before a commercial launch.
