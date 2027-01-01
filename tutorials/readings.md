# Two results as JSON before signup

Use Node.js 20+ in this repository. The script uses built-in fetch. It prints two results with their source credits. You can also paste one URL into a browser.

```sh
node tutorials/readings.mjs web
node tutorials/readings.mjs id
node tutorials/readings.mjs random
node tutorials/readings.mjs author
```

| Task | Saved requests |
| --- | --- |
| Two WEB passages | [Psalm 23:1](https://api.textnib.com/examples/scripture?language=en&book_id=PSA&chapter=23&verse=1) and [John 3:16](https://api.textnib.com/examples/scripture?language=en&book_id=JHN&chapter=3&verse=16) |
| Two Indonesian verses | [Yohanes 3:16](https://api.textnib.com/examples/scripture?language=id&book_id=JHN&chapter=3&verse=16) and [Yohanes 1:1](https://api.textnib.com/examples/scripture?language=id&book_id=JHN&chapter=1&verse=1) |
| Random quotation cards | [Two random quotes](https://api.textnib.com/examples/quote?language=en&mode=random&count=2) drawn from the small sample without replacement |
| By author | [Jane Austen](https://api.textnib.com/examples/quote?language=en&author=Jane+Austen) and [William Shakespeare](https://api.textnib.com/examples/quote?language=en&author=William+Shakespeare) |

`demo: true` marks a saved response. Each result in `data` has its own entry in `credits` at the same index. Preserve the source, attribution and license links. The `count` parameter accepts 1 or 2 and limits the number of matches. HTTP 404 lists available sample filters. Never send a token to these URLs.

## When you need more than the samples

Choose an edition in the [scripture catalog](https://textnib.com/catalog/scripture?lang=en) or [katalog Alkitab](https://textnib.com/id/catalog/scripture?lang=id). Check the available book, chapter and verse range for that edition. For other authors, open the [quote catalog](https://textnib.com/catalog/quote?lang=en). Start there to carry your settings into signup.

[Get a free key](https://textnib.com/signup) or [daftar gratis](https://textnib.com/id/signup) for server-side access. Personal projects include 1,000 calls per month and up to 30 per hour. Check the [current commercial terms](https://textnib.com/usage) for other uses. Use `POST https://api.textnib.com/v1/content` for live searches. The [OpenAPI contract](https://textnib.com/openapi.json) and [Node guide](node.md) explain the credentials. Keep them on the server.

## Work offline with an SDK or MCP

```sh
npm install --no-save --ignore-scripts https://textnib.com/sdk/textnib-0.9.0.tgz
npx --no textnib sample scripture --lang id
node tutorials/mcp.mjs --indonesian-verse
```

The offline Indonesian sample contains Yohanes 3:16. To ask a local MCP client for it, follow [the MCP setup](mcp.md) and call `textnib_library_sample` with `{"kind":"scripture","language":"id"}`. The offline tools work after installation without a project key. They return a bundled example per kind and language. Use the public GETs above for the larger saved selection.
