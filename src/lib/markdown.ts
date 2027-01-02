import TurndownService from 'turndown';
import { urlFor } from '@/sanity/lib/image';

const turndownService = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  hr: '---',
  bulletListMarker: '-',
});

// Preserve links
turndownService.addRule('preserveLinks', {
  filter: ['a'],
  replacement: (content, node: any) => {
    const href = node.getAttribute('href');
    return href ? `[${content}](${href})` : content;
  },
});

// Preserve images
turndownService.addRule('preserveImages', {
  filter: ['img'],
  replacement: (_content, node: any) => {
    const alt = node.getAttribute('alt') || '';
    const src = node.getAttribute('src') || '';
    return src ? `![${alt}](${src})` : '';
  },
});

export function htmlToMarkdown(html: string): string {
  // Simple extraction of <main> content if present, to avoid boilerplate
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const content = mainMatch ? mainMatch[1] : html;
  
  // Remove scripts, styles, and other non-content elements
  const cleanContent = content
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<nav[\s\S]*?<\/nav>/gi, '')
    .replace(/<footer[\s\S]*?<\/footer>/gi, '')
    .replace(/<header[\s\S]*?<\/header>/gi, '');

  return turndownService.turndown(cleanContent);
}

export function formatMarkdownPost(title: string, content: string): string {
  return `# ${title}\n\n${content}`;
}

const BLOCK_PREFIX: Record<string, string> = { h2: '## ', h3: '### ', blockquote: '> ' };
const MARK_WRAP: Record<string, string> = { strong: '**', em: '*', code: '`', 'strike-through': '~~' };

// Converts a Sanity post body to Markdown for the content-negotiation API.
export function portableTextToMarkdown(blocks: any[]): string {
  let output = '';
  let previousWasList = false;

  for (const block of blocks) {
    let text = '';
    if (block._type === 'image') {
      text = `![${block.alt || ''}](${urlFor(block).url()})`;
    } else if (block._type === 'codeBlock') {
      text = `\`\`\`${block.language || ''}\n${block.code}\n\`\`\``;
    } else if (block._type === 'block') {
      const links = new Map<string, string>(
        (block.markDefs || []).map((def: any) => [def._key, def.href])
      );
      text = (block.children || [])
        .map((span: any) => {
          // Keep surrounding whitespace outside the markers so they stay valid Markdown.
          const [, before, inner, after] = span.text.match(/^(\s*)([\s\S]*?)(\s*)$/);
          if (!inner) return span.text;
          const wrapped = [...(span.marks || [])].reverse().reduce((value: string, mark: string) => {
            if (links.has(mark)) return `[${value}](${links.get(mark)})`;
            const wrap = MARK_WRAP[mark] || '';
            return `${wrap}${value}${wrap}`;
          }, inner);
          return before + wrapped + after;
        })
        .join('')
        .replace(/\n/g, '  \n');
      text = block.listItem
        ? `${'   '.repeat((block.level || 1) - 1)}${block.listItem === 'number' ? '1.' : '-'} ${text}`
        : `${BLOCK_PREFIX[block.style] || ''}${text}`;
    }
    if (!text) continue;
    const isList = Boolean(block.listItem);
    output += (output ? (isList && previousWasList ? '\n' : '\n\n') : '') + text;
    previousWasList = isList;
  }

  return output;
}
