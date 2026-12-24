"""Read a journal question without passing a writer's entry to the API."""

import argparse
import json
import os

from textnib import TextNib, TextNibError, sample


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--live", action="store_true", help="Use one live API request")
    parser.add_argument("--ko", action="store_true", help="Read a Korean prompt")
    args = parser.parse_args()
    language = "ko" if args.ko else "en"

    if args.live:
        key = os.environ.get("TEXTNIB_API_KEY")
        if not key:
            parser.error("Set TEXTNIB_API_KEY on the server or omit --live to use a sample.")
        client = TextNib(key, "https://api.textnib.com")
        result = client.content(
            "journal", language=language, mode="sequence", filters={"topic": "evening"}
        )
    else:
        result = sample("journal", language)

    text = result["data"][0]["text"]
    if not isinstance(text, str) or not text.strip():
        raise SystemExit("No prompt available.")
    print(text)
    for credit in result.get("credits") or []:
        print(json.dumps(credit, ensure_ascii=False))


if __name__ == "__main__":
    try:
        main()
    except TextNibError as exc:
        if exc.status == 429:
            raise SystemExit("Rate limit reached. Wait before trying again.") from None
        raise SystemExit("Could not read a prompt. Check server access.") from None
    except (OSError, ValueError, IndexError, KeyError, TypeError):
        raise SystemExit("Could not read a prompt. Check the connection and response.") from None
