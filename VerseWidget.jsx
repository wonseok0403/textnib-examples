import React from "react";

// For the offline version, put verse.html in your public directory.
// The hosted version uses the time zone set in the TextNib channel.
export function VerseWidget({ publicWidgetId, timezone = "Asia/Manila" }) {
  if (publicWidgetId != null && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(publicWidgetId)) {
    throw new Error("Copy only the public widget ID from the published iframe.");
  }
  const src = publicWidgetId
    ? `https://api.textnib.com/embed/${publicWidgetId}`
    : `/verse.html?tz=${encodeURIComponent(timezone)}`;
  return (
    <iframe
      title="Daily Bible verse"
      src={src}
      width="100%"
      height="300"
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="strict-origin"
    />
  );
}
