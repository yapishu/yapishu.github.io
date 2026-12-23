import type { MarkdownInstance } from 'astro';
import { basename } from 'node:path';

interface Frontmatter {
  title: string;
  date: string;
  description?: string;
  draft?: boolean;
}

const files = import.meta.glob<MarkdownInstance<Frontmatter>>('./posts/*.md', { eager: true });
const formatDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export const posts = Object.entries(files)
  .filter(([, post]) => import.meta.env.DEV || !post.frontmatter.draft)
  .map(([file, { frontmatter, Content }]) => {
    const slug = basename(file, '.md');
    const { title } = frontmatter;
    // Astro serializes unquoted YAML dates as ISO timestamps.
    const date = String(frontmatter.date).split('T')[0];
    if (!title || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new Error(`${file} needs a title and a date (YYYY-MM-DD).`);
    }
    const published = new Date(date);
    if (isNaN(published.getTime()) || published.toISOString().slice(0, 10) !== date) {
      throw new Error(`${file} has an invalid date: ${date}`);
    }

    return {
      ...frontmatter,
      slug,
      date,
      displayDate: formatDate.format(published),
      Content,
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export type Post = typeof posts[number];
