import fs from 'node:fs';
import path from 'node:path';

export interface ArticleMeta {
  order: number;
  slug: string;
  url: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  keywords: string[];
  summary: string;
  focusRepos: string[];
  relatedBrands: string[];
  rawMarkdown: string;
  charCount: number;
}

const root = path.resolve(process.cwd());
const articlesDir = path.join(root, 'content/articles');

export function getArticles(): ArticleMeta[] {
  if (!fs.existsSync(articlesDir)) return [];
  const files = fs.readdirSync(articlesDir).filter(f => f.endsWith('.md'));
  const articles: ArticleMeta[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(articlesDir, file), 'utf8');
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!fmMatch) continue;

    const fmLines = fmMatch[1].split(/\r?\n/);
    const meta: Record<string, any> = {};
    for (const line of fmLines) {
      const idx = line.indexOf(':');
      if (idx === -1) continue;
      const k = line.slice(0, idx).trim();
      let v = line.slice(idx + 1).trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
        v = v.slice(1, -1);
      }
      meta[k] = v;
    }

    const body = fmMatch[2].trim();
    const slug = meta.slug || file.replace(/\.md$/, '');

    articles.push({
      order: Number(meta.order) || 999,
      slug,
      url: `/articles/${slug}/`,
      title: meta.title || slug,
      seoTitle: meta.seoTitle || meta.title || slug,
      description: meta.description || '',
      category: meta.category || '综合',
      publishedAt: meta.publishedAt || '2026-11-30',
      updatedAt: meta.updatedAt || '2026-11-30',
      keywords: meta.keywords ? meta.keywords.split(',').map((s: string) => s.trim()) : [],
      summary: meta.summary || '',
      focusRepos: meta.focusRepos ? meta.focusRepos.split(',').map((s: string) => s.trim()) : [],
      relatedBrands: meta.relatedBrands ? meta.relatedBrands.split(',').map((s: string) => s.trim()) : [],
      rawMarkdown: body,
      charCount: body.length
    });
  }

  return articles.sort((a, b) => a.order - b.order);
}

export function getArticleBySlug(slug: string): ArticleMeta | undefined {
  return getArticles().find(a => a.slug === slug);
}
