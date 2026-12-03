// @ts-check

const STATUS_TOKEN_RE = /(✅|❌|⚠️?)/g;

const SKIP_TAGS = new Set(['code', 'pre', 'script', 'style', 'svg', 'textarea']);

/** @type {Record<string, { variant: string; shapes: Array<{ tag: string; props: Record<string, string> }> }>} */
const ICON_SPECS = {
  '✅': {
    variant: 'allowed',
    shapes: [
      { tag: 'circle', props: { cx: '12', cy: '12', r: '10' } },
      { tag: 'path', props: { d: 'm9 12 2 2 4-4' } },
    ],
  },
  '❌': {
    variant: 'prohibited',
    shapes: [
      { tag: 'circle', props: { cx: '12', cy: '12', r: '10' } },
      { tag: 'path', props: { d: 'm15 9-6 6' } },
      { tag: 'path', props: { d: 'm9 9 6 6' } },
    ],
  },
  '⚠': {
    variant: 'warning',
    shapes: [
      { tag: 'path', props: { d: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z' } },
      { tag: 'path', props: { d: 'M12 9v4' } },
      { tag: 'path', props: { d: 'M12 17h.01' } },
    ],
  },
};

/**
 * Builds an accessible inline SVG HAST node for a status token.
 * @param {string} token
 * @returns {any}
 */
function createStatusSvgNode(token) {
  const key = token.startsWith('⚠') ? '⚠' : token;
  const spec = ICON_SPECS[key];
  return {
    type: 'element',
    tagName: 'svg',
    properties: {
      className: ['bop-status-icon', `bop-status-icon--${spec.variant}`],
      width: '15',
      height: '15',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '2.25',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      ariaHidden: 'true',
    },
    children: spec.shapes.map((shape) => ({
      type: 'element',
      tagName: shape.tag,
      properties: { ...shape.props },
      children: [],
    })),
  };
}

/**
 * Checks whether any ancestor element is inside SKIP_TAGS (e.g., code/pre/svg).
 * @param {any} node
 * @param {any} ctx
 * @returns {boolean}
 */
function hasSkippedAncestor(node, ctx) {
  let parent = ctx.parent(node);
  while (parent) {
    if (parent.type === 'element' && SKIP_TAGS.has(parent.tagName)) {
      return true;
    }
    parent = parent.type === 'root' ? undefined : ctx.parent(parent);
  }
  return false;
}

/**
 * Sätteri HAST plugin that replaces ✅, ❌, ⚠️, ⚠ symbols in Markdown articles
 * with accessible inline SVG Lucide icons at build time, leaving source `.md` files
 * and SEO metadata untouched.
 */
export const satteriStatusIconsPlugin = {
  name: 'satteri-status-icons',
  /**
   * @param {any} node
   * @param {any} ctx
   */
  text(node, ctx) {
    if (typeof node.value !== 'string') return;
    STATUS_TOKEN_RE.lastIndex = 0;
    if (!STATUS_TOKEN_RE.test(node.value)) return;
    if (hasSkippedAncestor(node, ctx)) return;

    STATUS_TOKEN_RE.lastIndex = 0;
    /** @type {any[]} */
    const replacementNodes = [];
    let lastIndex = 0;

    for (const match of node.value.matchAll(STATUS_TOKEN_RE)) {
      const idx = match.index ?? 0;
      if (idx > lastIndex) {
        replacementNodes.push({ type: 'text', value: node.value.slice(lastIndex, idx) });
      }
      replacementNodes.push(createStatusSvgNode(match[0]));
      lastIndex = idx + match[0].length;
    }

    if (lastIndex < node.value.length) {
      replacementNodes.push({ type: 'text', value: node.value.slice(lastIndex) });
    }

    if (replacementNodes.length > 0) {
      ctx.replaceNode(node, replacementNodes);
    }
  },
};
