/* Shelf geometry.
   Heights and widths come from a hash of the title so the shelf looks
   hand-stacked instead of stepping evenly from short to tall, and so a
   given book keeps the same spine on every render. */

const TONES = [
  ["#0d1117", "#1a212c"],
  ["#0b0f15", "#161c26"],
  ["#101720", "#1f2836"],
  ["#0a0e13", "#141a23"],
  ["#0e141c", "#222b39"],
];

function hash(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/* "The Hobbit - J.R.R. Tolkien" -> { title, author }.
   Splits on the last " - " so titles with their own dash survive. */
export function splitEntry(entry) {
  const at = entry.lastIndexOf(" - ");
  if (at === -1) return { title: entry, author: "" };
  return { title: entry.slice(0, at), author: entry.slice(at + 3) };
}

export function spine(entry, index = 0) {
  const { title, author } = splitEntry(entry);
  const h = hash(`${title}#${index}`);

  /* mostly random, with a nudge so long titles get room to sit vertically */
  const lift = Math.min(13, Math.round(title.length * 0.32));
  const [a, b] = TONES[(h >>> 13) % TONES.length];

  return {
    title,
    author,
    label: author ? `${title} - ${author}` : title,
    style: {
      height: `${57 + (h % 31) + lift}%`,
      width: `${26 + ((h >>> 7) % 30)}px`,
      "--sp-a": a,
      "--sp-b": b,
      "--sp-band": `${7 + ((h >>> 19) % 7)}px`,
      /* long titles set smaller so they still fit the board */
      "--sp-fs": title.length > 30 ? "0.76rem" : title.length > 24 ? "0.82rem" : "0.88rem",
    },
  };
}

