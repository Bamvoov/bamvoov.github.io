import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'posts');
const blogImagesRoot = path.join(process.cwd(), 'public', 'blog-images');
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);

export type PostImage = {
  src: string;
  caption?: string;
};

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  imageCount?: number;
};

export type PostData = PostSummary & {
  images: PostImage[];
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

function normalizeImagePath(slug: string, rawSrc: string): string {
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

export function getPostImages(slug: string, frontmatterImages: unknown): PostImage[] {
  const results: PostImage[] = [];
  const seen = new Set<string>();

  if (Array.isArray(frontmatterImages)) {
    for (const item of frontmatterImages) {
      if (typeof item === 'string') {
        const src = normalizeImagePath(slug, item);
        if (src && !seen.has(src)) {
          seen.add(src);
          results.push({ src });
        }
      } else if (item && typeof item === 'object' && typeof (item as { src?: unknown }).src === 'string') {
        const obj = item as { src: string; caption?: unknown };
        const src = normalizeImagePath(slug, obj.src);
        if (src && !seen.has(src)) {
          seen.add(src);
          const entry: PostImage = { src };
          if (typeof obj.caption === 'string' && obj.caption.trim()) {
            entry.caption = obj.caption.trim();
          }
          results.push(entry);
        }
      }
    }
  }

  // Auto-discover any images dropped into public/blog-images/<slug>/
  const postImageDir = path.join(blogImagesRoot, slug);
  if (fs.existsSync(postImageDir)) {
    const files = fs
      .readdirSync(postImageDir)
      .filter((name) => IMAGE_EXTENSIONS.has(path.extname(name).toLowerCase()))
      .sort();

    for (const file of files) {
      const src = `/blog-images/${slug}/${file}`;
      if (!seen.has(src)) {
        seen.add(src);
        results.push({ src });
      }
    }
  }

  return results;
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
    const images = getPostImages(slug, matterResult.data.images);

    return {
      slug,
      title: matterResult.data.title ? String(matterResult.data.title) : slug,
      date,
      description: matterResult.data.description ? String(matterResult.data.description).trim() : '',
      imageCount: images.length,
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
  const images = getPostImages(slug, matterResult.data.images);

  return {
    slug,
    title: matterResult.data.title ? String(matterResult.data.title) : slug,
    date,
    description: matterResult.data.description ? String(matterResult.data.description).trim() : '',
    images,
    imageCount: images.length,
    content: matterResult.content,
  };
}
