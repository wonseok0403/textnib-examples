# One daily verse, in the time zone of your site

A visitor in Los Angeles can see the same verse as a reader in Manila. Set a single time zone for the page. Try the [designer](https://textnib.com/widgets?kind=scripture&lang=en&theme=paper&day=0&tz=Asia%2FManila&utm_source=github&utm_medium=referral&utm_campaign=tn_developers_en&utm_content=widget_a) or open [verse.html](../verse.html) from a downloaded copy.

## Test the date change offline

Select **Asia/Manila**. Compare **Today** and **Tomorrow**. The date, text and reference change together. This file cycles through three passages from the [World English Bible](https://ebible.org/eng-web/). Keep each reference with the corresponding text. [Edition information](https://ebible.org/eng-web/copyright.htm) is available from eBible.

To embed the example, put `verse.html` next to your page. The controls disappear inside the frame. The example checks the local date again when a sleeping tab wakes up. No key, account, tracking script or backend is required.

```html
<iframe title="Daily Bible verse" src="verse.html?tz=Asia%2FManila"
  width="100%" height="300" loading="lazy" style="border:0"></iframe>
```

For React, put `verse.html` in the static public directory. Copy [VerseWidget.jsx](../VerseWidget.jsx) into your source directory, next to the component using it.

```jsx
import { VerseWidget } from "./VerseWidget.jsx";

export default function DailyReading() {
  return <VerseWidget timezone="Asia/Manila" />;
}
```

The offline file supports the time zones shown in its selector. For a different schedule, use a published channel.

## Publish a managed widget

1. Open the [English verse designer](https://textnib.com/widgets?kind=scripture&lang=en&theme=paper&day=0&tz=Asia%2FManila&utm_source=github&utm_medium=referral&utm_campaign=tn_developers_en&utm_content=widget_a). Preview the next day. **Save static HTML** exports one fixed card.
2. Choose **Create my free widget**, verify your email and continue with the free option. Check the actual dates, edition and schedule before publishing. The hosted schedule can differ from the offline examples.
3. Copy the published iframe into your website. React users can pass the public ID from its `/embed/` URL as the `publicWidgetId` prop. The published channel controls the time zone. Keep your private channel ID and API key off the page.
4. Open the page and check the installation in your dashboard. Return after midnight in your chosen time zone and verify that the date has changed.

One personal widget is free with no card required. See [plans](https://textnib.com/pricing) and [usage rights](https://textnib.com/usage) before commercial use.
