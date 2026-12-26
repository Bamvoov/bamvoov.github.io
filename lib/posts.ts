import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'posts');
const blogImagesRoot = path.join(process.cwd(), 'public', 'blog-images');

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  imageCount?: number;
};

export type PostData = PostSummary & {
  content: string;
};

function getMarkdownPostFiles(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  return fs.readdirSync(postsDirectory).filter((fileName) => {
    if (!fileName.endsWith('.md')) return false;
    const fullPath = path.join(postsDirectory, fileName);
    const stat = fs.statSync(fullPath);
    return stat.isFile() && stat.size > 0;
  });
}

function normalizeDate(rawDate: unknown): string {
  if (rawDate instanceof Date && !Number.isNaN(rawDate.getTime())) {
    return rawDate.toISOString().slice(0, 10);
  }
  if (typeof rawDate === 'string') {
    return rawDate.trim();
  }
  return '';
}

function getDateTimestamp(dateStr: string): number {
  if (!dateStr) return 0;
  const parsed = Date.parse(dateStr);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function normalizeImagePath(slug: string, rawSrc: string): string {
  const trimmed = rawSrc.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('/')) {
    return trimmed;
  }
  const slugDirPath = path.join(blogImagesRoot, slug, trimmed);
  if (fs.existsSync(slugDirPath)) {
    return `/blog-images/${slug}/${trimmed}`;
  }
  return `/blog-images/${trimmed}`;
}

export function extractInlineImagePaths(slug: string, content: string): Set<string> {
  const paths = new Set<string>();
  const mdImgRe = /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;

  for (const match of content.matchAll(mdImgRe)) {
    const normalized = normalizeImagePath(slug, match[1]);
    if (normalized) paths.add(normalized);
  }
  return paths;
}

export function getSortedPostsData(): PostSummary[] {
  const fileNames = getMarkdownPostFiles();
  const withMeta = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const stat = fs.statSync(fullPath);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);
    const date = normalizeDate(matterResult.data.date);
    const inlinePaths = extractInlineImagePaths(slug, matterResult.content);

    return {
      slug,
      title: matterResult.data.title ? String(matterResult.data.title) : slug,
      date,
      description: matterResult.data.description ? String(matterResult.data.description).trim() : '',
      imageCount: inlinePaths.size,
      _dateTs: getDateTimestamp(date),
      _mtime: stat.mtimeMs,
    };
  });

  withMeta.sort((a, b) => {
    if (b._dateTs !== a._dateTs) {
      return b._dateTs - a._dateTs;
    }
    return b._mtime - a._mtime;
  });

  return withMeta.map(({ _dateTs: _d, _mtime: _m, ...post }) => post);
}

export function getAllPostSlugs() {
  const fileNames = getMarkdownPostFiles();
  return fileNames.map((fileName) => ({
    params: {
      slug: fileName.replace(/\.md$/, ''),
    },
  }));
}

export async function getPostData(slug: string): Promise<PostData> {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const matterResult = matter(fileContents);
  const date = normalizeDate(matterResult.data.date);
  const inlinePaths = extractInlineImagePaths(slug, matterResult.content);

  return {
    slug,
    title: matterResult.data.title ? String(matterResult.data.title) : slug,
    date,
    description: matterResult.data.description ? String(matterResult.data.description).trim() : '',
    imageCount: inlinePaths.size,
    content: matterResult.content,
  };
}
