import katex from "katex";

// Renders a string containing inline ($...$) and display ($$...$$) LaTeX, **bold** and
// [label](https://url). A link label or a bold passage may itself contain formulas.
// Everything else is treated as plain text.
export function MathText({ text }) {
  if (!text) return null;
  return <>{renderInline(String(text))}</>;
}

function Formula({ tex, display }) {
  let html = "";
  try {
    html = katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: false });
  } catch (e) {
    return <span>{tex}</span>;
  }
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

// Formulas come first, so that brackets or asterisks inside them are never read as markup.
// URLs may contain balanced parentheses, as in DOIs like 10.1016/0375-9601(85)90093-3.
const TOKENS = /\$\$([\s\S]*?)\$\$|\$([^$]*)\$|\*\*((?:\$[^$]*\$|[^*$])+)\*\*|\[((?:\$[^$]*\$|[^\]$])+)\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g;

// Cuts a preview without splitting a formula, a link or a bold passage.
export function truncate(s, n) {
  if (s.length <= n) return s;
  let end = n;
  for (const m of s.matchAll(TOKENS)) {
    if (m.index < n && m.index + m[0].length > n) end = m.index + m[0].length;
  }
  return s.slice(0, end) + (end < s.length ? "…" : "");
}

function renderInline(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(TOKENS)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<Formula key={m.index} tex={m[1]} display />);
    else if (m[2] !== undefined) out.push(<Formula key={m.index} tex={m[2]} display={false} />);
    else if (m[3] !== undefined) out.push(<b key={m.index}>{renderInline(m[3])}</b>);
    else out.push(<a key={m.index} href={m[5]} target="_blank" rel="noreferrer">{renderInline(m[4])}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
