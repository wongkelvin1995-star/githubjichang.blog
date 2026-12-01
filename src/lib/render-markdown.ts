// Lightweight and safe Markdown to HTML renderer for articles
export function renderMarkdown(md: string): string {
  const lines = md.split(/\r?\n/);
  const html: string[] = [];
  let inTable = false;
  let tableHeaders: string[] = [];
  let tableRows: string[][] = [];

  function flushTable() {
    if (!inTable) return;
    let t = '<div class="almanac-table-wrap"><table class="almanac-table"><thead><tr>';
    for (const h of tableHeaders) t += `<th>${inlineFormat(h)}</th>`;
    t += '</tr></thead><tbody>';
    for (const row of tableRows) {
      t += '<tr>';
      for (const cell of row) t += `<td>${inlineFormat(cell)}</td>`;
      t += '</tr>';
    }
    t += '</tbody></table></div>';
    html.push(t);
    inTable = false;
    tableHeaders = [];
    tableRows = [];
  }

  function inlineFormat(str: string): string {
    return str
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Table handling
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      const parts = line.split('|').slice(1, -1).map(s => s.trim());
      if (/^:?-+:?$/.test(parts[0])) {
        // separator row, ignore
        continue;
      }
      if (!inTable) {
        inTable = true;
        tableHeaders = parts;
      } else {
        tableRows.push(parts);
      }
      continue;
    } else {
      flushTable();
    }

    if (!line.trim()) continue;

    // Headings
    if (line.startsWith('# ')) {
      // H1 is already output by template
      continue;
    } else if (line.startsWith('## ')) {
      html.push(`<h2>${inlineFormat(line.slice(3).trim())}</h2>`);
    } else if (line.startsWith('### ')) {
      html.push(`<h3>${inlineFormat(line.slice(4).trim())}</h3>`);
    } else if (line.startsWith('#### ')) {
      html.push(`<h4>${inlineFormat(line.slice(5).trim())}</h4>`);
    } else if (line.startsWith('> ')) {
      html.push(`<blockquote><p>${inlineFormat(line.slice(2).trim())}</p></blockquote>`);
    } else if (line.startsWith('- ')) {
      html.push(`<p style="margin-left: 1.25rem; text-indent: -1.25rem; margin-bottom: 0.5rem;">• ${inlineFormat(line.slice(2).trim())}</p>`);
    } else if (/^\d+\. /.test(line)) {
      html.push(`<p style="margin-left: 1.5rem; text-indent: -1.5rem; margin-bottom: 0.5rem;">${inlineFormat(line.trim())}</p>`);
    } else if (line.startsWith('---')) {
      html.push('<hr style="border: 0; border-top: 1px solid var(--border-color); margin: 2rem 0;" />');
    } else {
      html.push(`<p>${inlineFormat(line.trim())}</p>`);
    }
  }

  flushTable();
  return html.join('\n');
}
