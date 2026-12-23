/** Keep the two oil names together when there is room for each phrase. */
export function StoryTitle({ text }: { text: string }) {
  return text.split(/((?:Essential|Fragrance) Oil)/g).map((part, index) =>
    index % 2 ? (
      <span key={index} lang="en" className="inline-block max-w-full wrap-anywhere">
        {part}
      </span>
    ) : (
      part
    )
  );
}

/**
 * Keeps each short Thai phrase on one line so a heading breaks between phrases,
 * not inside a word. Long phrases stay free to wrap.
 */
export function ThaiPhrases({ text }: { text: string }) {
  const parts = text.split(/(\s+)/);

  return (
    <>
      {parts.map((part, index) => {
        if (part.length === 0) return null;
        if (/^\s+$/.test(part) || part.length > 18) {
          return <span key={index}>{part}</span>;
        }
        return (
          <span key={index} className="thai-phrase">
            {part}
          </span>
        );
      })}
    </>
  );
}
