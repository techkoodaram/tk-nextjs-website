// One-off migration: content/blog/*.mdx -> Sanity `post` documents.
// Usage: node scripts/migrate-blog-to-sanity.mjs [--dry-run] [--force]
//   --dry-run  convert and report only; uploads and writes nothing
//   --force    also replace posts that were edited in Sanity since they were created
import fs from 'fs';
import path from 'path';
import { createClient } from '@sanity/client';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { toString as mdastToString } from 'mdast-util-to-string';

loadEnvLocal();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_WRITE_TOKEN;

if (!projectId || !dataset || !token) {
  throw new Error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID / NEXT_PUBLIC_SANITY_DATASET / SANITY_WRITE_TOKEN');
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2026-08-06',
  token,
  useCdn: false,
});

const postsDir = path.join(process.cwd(), 'content/blog');
const publicDir = path.join(process.cwd(), 'public');
const assetCache = new Map();
const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].trim().replace(/^(['"])(.*)\1$/, '$2');
  }
}

let keyCounter = 0;
function key() {
  return `k${(keyCounter++).toString(36).padStart(5, '0')}`;
}

async function uploadImage(webPath) {
  if (!webPath) return null;
  if (assetCache.has(webPath)) return assetCache.get(webPath);
  const filePath = path.join(publicDir, webPath);
  if (!fs.existsSync(filePath)) throw new Error(`Image not found on disk: ${webPath}`);
  if (dryRun) {
    assetCache.set(webPath, `dry-run:${webPath}`);
    return assetCache.get(webPath);
  }
  const asset = await client.assets.upload('image', fs.createReadStream(filePath), {
    filename: path.basename(filePath),
  });
  assetCache.set(webPath, asset._id);
  return asset._id;
}

// Returns leaf-level spans; link definitions are collected into markDefs.
function toSpans(node, marks, markDefs) {
  const children = (extra) => node.children.flatMap((c) => toSpans(c, [...marks, ...extra], markDefs));
  const span = (text, extra = []) => [{ _type: 'span', _key: key(), text, marks: [...marks, ...extra] }];
  switch (node.type) {
    case 'text':
      // Markdown soft line breaks are spaces; Portable Text would render them as <br>.
      return span(node.value.replace(/\s*\n\s*/g, ' '));
    case 'break':
      return span('\n');
    case 'strong':
      return children(['strong']);
    case 'emphasis':
      return children(['em']);
    case 'delete':
      return children(['strike-through']);
    case 'inlineCode':
      return span(node.value, ['code']);
    case 'link': {
      const markKey = key();
      markDefs.push({ _type: 'link', _key: markKey, href: node.url });
      return children([markKey]);
    }
    default:
      throw new Error(`Unsupported inline Markdown: ${node.type}`);
  }
}

function buildTextBlock(nodes, style, extra = {}) {
  const markDefs = [];
  const children = nodes.flatMap((n) => toSpans(n, [], markDefs));
  if (children.length) {
    children[0].text = children[0].text.trimStart();
    children[children.length - 1].text = children[children.length - 1].text.trimEnd();
  }
  return { _type: 'block', _key: key(), style, markDefs, children, ...extra };
}

// Images can share a paragraph with text or other images, so split around them.
async function paragraphToBlocks(node, style = 'normal', extra = {}) {
  const blocks = [];
  let run = [];
  const flush = () => {
    if (mdastToString({ type: 'paragraph', children: run }).trim()) blocks.push(buildTextBlock(run, style, extra));
    run = [];
  };
  for (const child of node.children) {
    if (child.type === 'image') {
      flush();
      const assetId = await uploadImage(child.url);
      blocks.push({ _type: 'image', _key: key(), alt: child.alt || '', asset: { _type: 'reference', _ref: assetId } });
    } else {
      run.push(child);
    }
  }
  flush();
  return blocks;
}

async function nodeToBlocks(node, level = 1) {
  switch (node.type) {
    case 'heading':
      return paragraphToBlocks(node, node.depth <= 2 ? 'h2' : 'h3');
    case 'paragraph':
      return paragraphToBlocks(node);
    case 'blockquote': {
      const blocks = [];
      for (const child of node.children) blocks.push(...(await nodeToBlocks(child)));
      return blocks.map((b) => (b._type === 'block' && !b.listItem ? { ...b, style: 'blockquote' } : b));
    }
    case 'list': {
      const blocks = [];
      const extra = { listItem: node.ordered ? 'number' : 'bullet', level };
      for (const item of node.children) {
        for (const child of item.children) {
          if (child.type === 'paragraph') blocks.push(...(await paragraphToBlocks(child, 'normal', extra)));
          else blocks.push(...(await nodeToBlocks(child, level + 1)));
        }
      }
      return blocks;
    }
    case 'code':
      return [{ _type: 'codeBlock', _key: key(), language: node.lang || '', code: node.value }];
    case 'thematicBreak':
      return []; // no divider type in the schema
    default:
      throw new Error(`Unsupported Markdown block: ${node.type}`);
  }
}

// "2026-02-9" -> "2026-02-09"
function normalizeDate(value) {
  const iso = value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
  const [y, m, d] = iso.split('-');
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

async function buildPost(filename) {
  const slug = filename.replace(/\.mdx$/, '');
  const { data, content } = matter(fs.readFileSync(path.join(postsDir, filename), 'utf8'));
  keyCounter = 0;

  const coverAssetId = await uploadImage(data.coverImage);
  if (!coverAssetId) console.warn(`  ! ${slug}: no cover image`);
  const body = [];
  for (const node of unified().use(remarkParse).use(remarkGfm).parse(content).children) {
    body.push(...(await nodeToBlocks(node)));
  }

  return {
    _id: `post-${slug}`,
    _type: 'post',
    title: data.title,
    slug: { _type: 'slug', current: slug },
    date: normalizeDate(data.date),
    description: data.description,
    author: data.author,
    authorUrl: data.authorUrl,
    coverImage: coverAssetId
      ? { _type: 'image', asset: { _type: 'reference', _ref: coverAssetId } }
      : undefined,
    body,
  };
}

async function main() {
  const existing = await client.fetch(
    '*[_type == "post"]{_id, _createdAt, _updatedAt, "slug": slug.current}',
    {},
    { perspective: 'raw' }
  );
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith('.mdx'));
  let written = 0;
  for (const file of files) {
    const slug = file.replace(/\.mdx$/, '');
    const matches = existing.filter((p) => p.slug === slug || p._id.endsWith(`post-${slug}`));
    const edited = matches.some((p) => p._id !== `post-${slug}` || p._createdAt !== p._updatedAt);
    if (edited && !force) {
      console.log(`skip    ${slug} (already edited in Sanity; use --force to replace)`);
      continue;
    }
    const doc = await buildPost(file);
    const images = doc.body.filter((b) => b._type === 'image').length;
    if (!dryRun) await client.createOrReplace(doc);
    written += 1;
    console.log(`${matches.length ? 'replace' : 'create '} ${slug} (${doc.body.length} blocks, ${images} images)`);
  }
  console.log(`\n${dryRun ? 'Dry run: would write' : 'Wrote'} ${written} of ${files.length} posts, ${assetCache.size} images.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
