import { marked } from "marked";

marked.setOptions({
  breaks: true,
  gfm: true,
});

export const convertMarkdownToHtml = (markdown: string): string => {
  if (!markdown.trim()) return "";
  return marked.parse(markdown, { async: false }) as string;
};

export const formatHtml = (html: string): string => {
  if (!html.trim()) return "";

  const tokens = html
    .replace(/>\s+</g, "><")
    .trim()
    .split(/(<[^>]+>)/)
    .filter(Boolean);

  let indent = 0;
  const lines: string[] = [];
  const voidElements = new Set([
    "area", "base", "br", "col", "embed", "hr", "img",
    "input", "link", "meta", "param", "source", "track", "wbr",
  ]);

  for (const token of tokens) {
    if (token.startsWith("<")) {
      const isClosing = /^<\/[\w]/.test(token);
      const isSelfClosing = /\/>$/.test(token);
      const tagMatch = token.match(/^<\/?(\w+)/);
      const tagName = tagMatch ? tagMatch[1].toLowerCase() : "";
      const isVoid = voidElements.has(tagName);

      if (isClosing) indent = Math.max(0, indent - 1);

      if (lines.length > 0 && /^\s*$/.test(lines[lines.length - 1])) {
        lines[lines.length - 1] = "  ".repeat(indent) + token;
      } else {
        lines.push("  ".repeat(indent) + token);
      }

      if (!isClosing && !isSelfClosing && !isVoid) indent++;
    } else if (token.trim()) {
      const last = lines[lines.length - 1] ?? "";
      if (last && !last.endsWith(">")) {
        lines[lines.length - 1] += token;
      } else {
        lines.push("  ".repeat(indent) + token);
      }
    }
  }

  return lines.join("\n");
};

export const generateFullHtmlDocument = (
  bodyHtml: string,
  isDark: boolean
): string => {
  const bootstrapTheme = isDark
    ? "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap-dark.min.css"
    : "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";

  return `<!DOCTYPE html>
<html lang="ru"${isDark ? ' data-bs-theme="dark"' : ""}>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Документ</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
${isDark ? `  <link href="${bootstrapTheme}" rel="stylesheet">\n` : ""}  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <style>
    body { padding: 1.5rem; max-width: 900px; margin: 0 auto; }
    pre { background: ${isDark ? "#1e1e1e" : "#f5f5f5"}; padding: 1rem; border-radius: 0.375rem; overflow-x: auto; }
    code { background: ${isDark ? "#2d2d2d" : "#f0f0f0"}; padding: 0.15rem 0.3rem; border-radius: 0.2rem; font-size: 0.9em; }
    pre code { background: none; padding: 0; }
    table { width: 100%; margin-bottom: 1rem; }
    img { max-width: 100%; height: auto; }
    blockquote { border-left: 4px solid var(--bs-border-color); margin: 0 0 1rem; padding: 0.5rem 1rem; color: var(--bs-secondary-color); }
  </style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
};

export const generateSourceCode = (bodyHtml: string, isDark: boolean): string =>
  generateFullHtmlDocument(formatHtml(bodyHtml), isDark);

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      return true;
    } catch {
      return false;
    }
  }
};

export const downloadFile = (content: string, filename: string, mimeType = "text/html"): void => {
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const readFileContent = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsText(file, "UTF-8");
  });

export const getMarkdownStats = (text: string) => {
  const lines = text.split("\n");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  return { lines: lines.length, words, chars };
};
