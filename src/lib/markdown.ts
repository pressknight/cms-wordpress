// Tiny safe-ish markdown -> HTML renderer for blog posts and case studies.
// Supports: headings (## ###), paragraphs, bold (**), italic (*), inline code (`),
// unordered lists (- ), ordered lists (1. ), blockquotes (>), and line breaks.
// Escapes raw HTML to prevent injection from CMS content.

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Allow only safe URL schemes in markdown links. Blocks javascript:, data:, vbscript:, etc.
function safeHref(url: string): string {
  const trimmed = url.trim();
  // Allow relative URLs (starting with /, #, ?) and explicit safe schemes
  if (/^(\/|#|\?)/.test(trimmed)) return trimmed;
  return /^(https?|mailto|tel):/i.test(trimmed) ? trimmed : "#";
}

function inline(text: string): string {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code class="rounded bg-white/[0.06] px-1.5 py-0.5 text-[0.9em] text-primary">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, url: string) => {
      // label is already HTML-escaped by escapeHtml() above, since this regex runs on
      // the post-escape string. The href value still needs scheme filtering + attribute escaping.
      const href = safeHref(url).replace(/"/g, "&quot;");
      return `<a href="${href}" class="text-primary underline-offset-4 hover:underline">${label}</a>`;
    });
}

export function renderMarkdown(src: string): string {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (/^\s*$/.test(line)) {
      i++;
      continue;
    }

    // Heading
    const h = /^(#{2,4})\s+(.*)$/.exec(line);
    if (h) {
      const level = h[1].length;
      const cls =
        level === 2
          ? "mt-12 font-display text-3xl font-bold tracking-tight sm:text-4xl"
          : level === 3
            ? "mt-10 font-display text-2xl font-semibold tracking-tight"
            : "mt-8 font-display text-xl font-semibold";
      out.push(`<h${level} class="${cls}">${inline(h[2])}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        buf.push(lines[i].slice(2));
        i++;
      }
      out.push(
        `<blockquote class="my-6 border-l-2 border-primary/60 bg-white/[0.02] px-5 py-3 text-base italic text-foreground/90">${inline(buf.join(" "))}</blockquote>`,
      );
      continue;
    }

    // Unordered list
    if (/^\s*-\s+/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*-\s+/, ""));
        i++;
      }
      out.push(
        '<ul class="my-5 space-y-2 pl-5 [&>li]:relative [&>li]:pl-1 [&>li]:before:absolute [&>li]:before:-left-4 [&>li]:before:top-[0.65em] [&>li]:before:h-1 [&>li]:before:w-1 [&>li]:before:rounded-full [&>li]:before:bg-primary">' +
          buf.map((b) => `<li>${inline(b)}</li>`).join("") +
          "</ul>",
      );
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i++;
      }
      out.push(
        '<ol class="my-5 list-decimal space-y-2 pl-6 marker:text-primary">' +
          buf.map((b) => `<li>${inline(b)}</li>`).join("") +
          "</ol>",
      );
      continue;
    }

    // Paragraph (collect until blank line)
    const buf: string[] = [];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(#{2,4})\s+/.test(lines[i]) && !/^\s*-\s+/.test(lines[i]) && !/^\s*\d+\.\s+/.test(lines[i]) && !lines[i].startsWith("> ")) {
      buf.push(lines[i]);
      i++;
    }
    out.push(`<p class="my-5 text-base leading-relaxed text-muted-foreground sm:text-lg">${inline(buf.join(" "))}</p>`);
  }

  return out.join("\n");
}
