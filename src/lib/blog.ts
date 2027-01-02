import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import { isSanityConfigured } from '@/sanity/env';
import type { PortableTextBlock } from 'next-sanity';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  author: string;
  authorUrl?: string;
  coverImage?: string;
  body?: PortableTextBlock[];
  content?: string;
  youtubeId?: string;
  [key: string]: any;
}

const POSTS_DIRECTORY = path.join(process.cwd(), 'content/blog');

function getLocalMdxPosts(): BlogPost[] {
  try {
    if (!fs.existsSync(POSTS_DIRECTORY)) {
      return [];
    }
    const files = fs.readdirSync(POSTS_DIRECTORY).filter((file) => file.endsWith('.mdx'));
    return files.map((file) => {
      const slug = file.replace(/\.mdx$/, '');
      const filePath = path.join(POSTS_DIRECTORY, file);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContent);

      return {
        slug,
        title: data.title || '',
        date: data.date ? String(data.date) : '',
        description: data.description || '',
        author: data.author || 'techKoodaram Team',
        authorUrl: data.authorUrl,
        coverImage: data.coverImage,
        youtubeId: data.youtubeId,
        content,
      };
    });
  } catch (error) {
    console.error('Error reading local MDX blog posts:', error);
    return [];
  }
}

function getLocalMdxPostBySlug(slug: string): BlogPost | null {
  try {
    const filePath = path.join(POSTS_DIRECTORY, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) {
      return null;
    }
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContent);

    return {
      slug,
      title: data.title || '',
      date: data.date ? String(data.date) : '',
      description: data.description || '',
      author: data.author || 'techKoodaram Team',
      authorUrl: data.authorUrl,
      coverImage: data.coverImage,
      youtubeId: data.youtubeId,
      content,
    };
  } catch (error) {
    console.error(`Error reading local MDX blog post ${slug}:`, error);
    return null;
  }
}

const postFields = `
  title,
  "slug": slug.current,
  date,
  description,
  author,
  authorUrl,
  "coverImage": coverImage.asset->url
`;

export async function getAllPosts(): Promise<BlogPost[]> {
  const localPosts = getLocalMdxPosts();
  let sanityPosts: BlogPost[] = [];

  if (isSanityConfigured) {
    try {
      sanityPosts = await client.fetch(
        `*[_type == "post"] | order(date desc) { ${postFields} }`,
        {},
        { next: { revalidate: 60 } }
      );
    } catch (error) {
      // Sanity not available or not configured; fallback to local MDX posts
    }
  }

  const postMap = new Map<string, BlogPost>();
  for (const post of localPosts) {
    postMap.set(post.slug, post);
  }
  for (const post of sanityPosts) {
    // Sanity is the source of truth; local MDX is only a fallback.
    if (post.slug) {
      postMap.set(post.slug, post);
    }
  }

  const allPosts = Array.from(postMap.values());
  allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return allPosts;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (isSanityConfigured) {
    try {
      const post = await client.fetch<BlogPost | null>(
        `*[_type == "post" && slug.current == $slug][0] { ${postFields}, body }`,
        { slug },
        { next: { revalidate: 60 } }
      );
      if (post) return post;
    } catch (error) {
      console.error(`Error fetching blog post ${slug} from Sanity:`, error);
    }
  }

  return getLocalMdxPostBySlug(slug);
}

export { urlFor };
