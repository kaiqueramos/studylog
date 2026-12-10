import { buildGlossaryMatcher } from '../data/glossary-entries.mjs';

const SKIP_PARENT_TYPES = new Set([
  'heading',
  'link',
  'linkReference',
  'definition',
  'code',
  'inlineCode',
  'html',
  'yaml',
  'toml',
  'image',
  'imageReference',
]);

function splitTextWithGlossaryLinks(value, base, regex, resolve) {
  regex.lastIndex = 0;
  const nodes = [];
  let lastIndex = 0;

  for (const match of value.matchAll(regex)) {
    const matchedText = match[1];
    const start = match.index;
    const entry = resolve(matchedText);
    if (!entry) continue;

    if (start > lastIndex) {
      nodes.push({ type: 'text', value: value.slice(lastIndex, start) });
    }

    nodes.push({
      type: 'link',
      url: `${base}/glossario/#${entry.id}`,
      title: entry.shortDefinition,
      data: {
        hProperties: {
          className: ['glossary-ref'],
        },
      },
      children: [{ type: 'text', value: matchedText }],
    });

    lastIndex = start + matchedText.length;
  }

  if (nodes.length === 0) return null;

  if (lastIndex < value.length) {
    nodes.push({ type: 'text', value: value.slice(lastIndex) });
  }

  return nodes;
}

function transformNode(node, base, regex, resolve) {
  if (!node || !Array.isArray(node.children)) return;
  if (SKIP_PARENT_TYPES.has(node.type)) return;

  const nextChildren = [];
  for (const child of node.children) {
    if (child.type === 'text' && typeof child.value === 'string') {
      const replaced = splitTextWithGlossaryLinks(child.value, base, regex, resolve);
      if (replaced) {
        nextChildren.push(...replaced);
        continue;
      }
    } else {
      transformNode(child, base, regex, resolve);
    }
    nextChildren.push(child);
  }
  node.children = nextChildren;
}

export default function remarkGlossaryLinks(options = {}) {
  const rawBase = typeof options.base === 'string' ? options.base : '';
  const base = rawBase.replace(/\/$/, '');
  const { regex, resolve } = buildGlossaryMatcher();

  return (tree) => {
    transformNode(tree, base, regex, resolve);
  };
}
