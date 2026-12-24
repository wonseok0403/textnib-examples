# Read a journal prompt from a Python service

A reminder job needs a question and a locale. The writer’s answer belongs in the journal. The running example is [journal.py](journal.py).

## 1. Install the wheel in a virtual environment

On macOS or Linux, start in the repository root.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install https://textnib.com/sdk/textnib-0.8.0-py3-none-any.whl
.venv/bin/python tutorials/journal.py
.venv/bin/python tutorials/journal.py --ko
```

On Windows use `py -3 -m venv .venv` and replace `.venv/bin/python` with `.venv\Scripts\python.exe`. The sample commands work offline after installation. Both languages return a single line. Read it from `data[0]`.

```python
from textnib import sample

response = sample("journal", "en")
print(response["data"][0]["text"])
```

## 2. Fetch an evening prompt

Keep credentials in the server environment. For a paid production deployment, register your HTTPS hostname and configure `TEXTNIB_DOMAIN`. The example reads a stored question, so a live request uses an API call and no AI credits.

```python
import os
from textnib import TextNib

def evening_question(language="en"):
    client = TextNib(os.environ["TEXTNIB_API_KEY"], "https://api.textnib.com")
    result = client.content(
        "journal", language=language, mode="sequence", filters={"topic": "evening"}
    )
    return result["data"][0]["text"], result.get("credits") or []
```

Only run the live command if you have configured a key and intend to use quota.

```sh
.venv/bin/python tutorials/journal.py --live
```

## 3. Connect it to your reminder

Use the question as the reminder text and render any credits alongside it. The demo validates the result and exits with a nonzero status on error. For HTTP 429, use the SDK exception’s `retry_after` value before the next attempt. On an empty response, let the writer continue without a prompt. Do not log journal entries or credentials.

The command starts a new sequence each time. To continue a sequence across calls, keep the response’s `cursor` on your server and pass it back with the same filters.

[TextNib SDK guide](https://textnib.com/docs/sdk?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_en&utm_content=sdk_guide) · [Node.js](node.md) · [MCP](mcp.md)
