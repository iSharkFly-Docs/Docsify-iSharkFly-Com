// Imports the docsify documentation into this VitePress site.
//
//   node scripts/import-docsify.mjs <docsify-repo>              English pages -> src/, sidebar -> scripts/nav.json
//   node scripts/import-docsify.mjs --zh <docs-dir>             Chinese pages -> i18n/zh/
//
// Docsify-only Markdown is rewritten for VitePress:
//   - `?> text` / `!> text`             -> ::: tip / ::: warning containers
//   - `> [!TIP] text` (v5, one line)     -> GitHub alert with the marker on its own line
//   - `## Title :id=x`                   -> `## Title {#x}`
//   - [x](page.md?id=a), [x](zh-cn/a.md) -> [x](/page#a)
//   - [x](file ':include ...')          -> inlined content, code block or <iframe>
//   - <output> live demos                -> <output v-pre> (not compiled by Vue)
//   - <script>/<style> demos             -> removed (they need the docsify runtime)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(SITE_DIR, 'src');
const ZH_DIR = path.join(SITE_DIR, 'i18n', 'zh');
const NAV_FILE = path.join(SITE_DIR, 'scripts', 'nav.json');

// Docsify layout files; VitePress builds the navigation from scripts/nav.json instead.
const SKIP_FILES = new Set(['_sidebar.md', '_navbar.md', '_coverpage.md']);
const STATIC_DIRS = ['_media', '_images'];

// Docsify aliases these pages to remote files (see the old docs/index.html).
const REMOTE_PAGES = {
  'awesome': 'https://github.com/docsifyjs/awesome-docsify',
  'changelog': 'https://github.com/docsifyjs/docsify/blob/develop/CHANGELOG.md',
};

const CODE_LANG = { js: 'js', md: 'markdown', html: 'html', css: 'css', json: 'json', sh: 'bash', yaml: 'yaml', yml: 'yaml' };

function isExternal(target) {
  return /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(target);
}

// Page path relative to the docs root, e.g. "zh-cn/quickstart.md" -> "quickstart.md".
function normalizePagePath(target) {
  return target.replace(/^(\.\.?\/)+/, '').replace(/^\//, '').replace(/^zh-cn\//, '');
}

function rewriteLinkTarget(target) {
  if (!target || target.startsWith('#') || isExternal(target))
    return target;
  const rel = normalizePagePath(target);
  if (STATIC_DIRS.some(dir => rel.startsWith(`${dir}/`)))
    return `/${rel}`;

  // Links may omit the .md extension: older Chinese pages use "zh-cn/page", and v5 pages
  // link to the remote aliases as "awesome?id=themes".
  const extensionless = rel.match(/^([^?#.]*?)\/?(?:\?id=([^#&]+))?(?:#(.*))?$/);
  const match = rel.match(/^([^?#]*?)\.md(?:\?id=([^#&]+))?(?:#(.*))?$/)
    ?? (extensionless && (/^(\.\.?\/)*\/?zh-cn\//.test(target) || REMOTE_PAGES[extensionless[1]]) ? extensionless : null);
  if (!match)
    return target;
  const [, page, id, hash] = match;
  const anchor = id ?? hash;
  const url = REMOTE_PAGES[page]
    ?? (page === 'README' || page === '' ? '/' : `/${page.replace(/\/README$/, '/')}`);
  return anchor ? `${url}#${anchor}` : url;
}

// Rewrites Markdown links in text outside inline code spans.
function rewriteLinks(line) {
  return line.split(/(`+[^`]*`+)/).map((part, i) => {
    if (i % 2)
      return part;
    return part.replace(/(!?\[[^\]]*\]\()([^)\s]+)((?:\s+(?:'[^']*'|"[^"]*"))?)\)/g, (_, open, target, title) => {
      // Docsify link options such as ':target=_blank' or ':disabled' have no VitePress equivalent.
      const keptTitle = /^\s*['"]:/.test(title) ? '' : title;
      const url = rewriteLinkTarget(target);
      // VitePress treats every .md link as a page; link to raw static Markdown files with plain HTML.
      if (!open.startsWith('!') && /^\/_(media|images)\/.*\.md$/.test(url))
        return `<a href="${url}" target="_blank">${open.slice(1, -2)}</a>`;
      return `${open}${url}${keptTitle})`;
    });
  }).join('');
}

function parseIncludeOptions(options) {
  const result = {};
  for (const token of options.split(/\s+/).filter(Boolean)) {
    const [key, value] = token.replace(/^:/, '').split('=');
    result[key] = value ?? true;
  }
  return result;
}

// Docsify fragments are marked with "/// [name]" or "### [name]" lines.
function extractFragment(content, name) {
  const marker = new RegExp(`^\\s*(?:///|###)\\s*\\[${name}\\]\\s*$`, 'm');
  const parts = content.split(marker);
  return parts.length >= 3 ? parts[1].replace(/^\r?\n/, '').replace(/\s+$/, '') : content;
}

function convertInclude(label, target, options, docsDir) {
  const opts = parseIncludeOptions(options);
  if (isExternal(target)) {
    if (opts.type === 'iframe') {
      const width = opts.width ?? '100%';
      const height = opts.height ?? '400px';
      return [`<iframe src="${target}" width="${width}" height="${height}" frameborder="0"></iframe>`];
    }
    // Remote embeds (for example gists) cannot be fetched at build time; link to them instead.
    return [`[${label || target}](${target})`];
  }

  const file = path.join(docsDir, normalizePagePath(target));
  if (!fs.existsSync(file)) {
    console.warn(`[import] Embedded file ${target} not found; kept as a link.`);
    return [`[${label || target}](${rewriteLinkTarget(target)})`];
  }
  let content = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  if (typeof opts.fragment === 'string')
    content = extractFragment(content, opts.fragment);

  const ext = path.extname(file).slice(1);
  if (opts.type === 'code' || ext !== 'md') {
    const lang = opts.text ? 'text' : (CODE_LANG[ext] ?? ext);
    // Use a fence longer than any backtick run in the content (a page may embed its own source).
    const longest = Math.max(2, ...(content.match(/`+/g) ?? []).map(run => run.length));
    const fence = '`'.repeat(longest + 1);
    return [fence + lang, ...content.replace(/\s+$/, '').split('\n'), fence];
  }
  // Docsify drops the YAML front matter of embedded Markdown files (front-matter plugin).
  content = content.replace(/^---\n[\s\S]*?\n---\n+/, '');
  return convertMarkdown(content, docsDir).replace(/\s+$/, '').split('\n');
}

function convertMarkdown(text, docsDir) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let fence = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1];
      else if (line.trim().startsWith(fence)) fence = null;
      out.push(line);
      continue;
    }
    if (fence) {
      out.push(line);
      continue;
    }

    // Inline <script>/<style> demos need the docsify runtime (executeScript); VitePress would
    // compile them as the page's own Vue SFC blocks, so drop them.
    const block = line.match(/^\s*<(script|style)\b[^>]*>/);
    if (block) {
      const close = `</${block[1]}>`;
      while (i < lines.length && !lines[i].includes(close))
        i++;
      continue;
    }

    const include = line.match(/^\s*\[([^\]]*)\]\((\S+)\s+(['"])([^'"]*:include[^'"]*)\3\)\s*$/);
    if (include) {
      out.push(...convertInclude(include[1], include[2], include[4], docsDir));
      continue;
    }

    // Docsify v5 allows "> [!TIP] text" on one line, with lazy continuation lines; VitePress
    // needs the alert marker on its own line and every line prefixed with ">".
    const alert = line.match(/^(\s*)>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
    if (alert) {
      const [, indent, type, rest] = alert;
      out.push(`${indent}> [!${type.toUpperCase()}]`);
      if (rest)
        out.push(`${indent}> ${rewriteLinks(rest)}`);
      while (i + 1 < lines.length && lines[i + 1].trim() !== '' && !/^\s*(#|```|~~~)/.test(lines[i + 1])) {
        const next = lines[++i];
        out.push(/^\s*>/.test(next) ? rewriteLinks(next) : `${indent}> ${rewriteLinks(next.trim())}`);
      }
      continue;
    }

    // Heading ids: "## Title :id=custom-id" -> "## Title {#custom-id}"; drop docsify-ignore markers.
    if (/^#{1,6}\s/.test(line)) {
      out.push(rewriteLinks(line)
        .replace(/\s*(<!--\s*)?\{docsify-ignore(-all)?\}(\s*-->)?/g, '')
        .replace(/\s+:id=(\S+)\s*$/, ' {#$1}'));
      continue;
    }

    const callout = line.match(/^\s*([?!])>\s?(.*)$/);
    if (callout) {
      const body = [callout[2]];
      while (i + 1 < lines.length && lines[i + 1].trim() !== '' && !/^\s*([?!]>|#|```)/.test(lines[i + 1]))
        body.push(lines[++i]);
      if (out.length && out[out.length - 1].trim() !== '')
        out.push('');
      out.push(callout[1] === '!' ? '::: warning' : '::: tip', ...body.map(rewriteLinks), ':::');
      if (i + 1 < lines.length && lines[i + 1].trim() !== '')
        out.push('');
      continue;
    }

    out.push(rewriteLinks(line)
      .replace(/<output(?![^>]*\bv-pre\b)/g, '<output v-pre')
      // HTML attributes pointing at static files must be absolute, or Vite resolves them as modules.
      .replace(/\b(src|href|srcset)="(?:\.\.?\/)*(_media|_images)\//g, '$1="/$2/')
      // Upstream ui-kit.md writes "<figcaption>1<figcaption>"; browsers tolerate it, Vue does not.
      .replace(/<figcaption>([^<]*)<figcaption>/g, '<figcaption>$1</figcaption>'));
  }
  return out.join('\n');
}

function listMarkdown(dir) {
  return fs.readdirSync(dir).filter(name => name.endsWith('.md') && !SKIP_FILES.has(name));
}

function outputName(name) {
  return name === 'README.md' ? 'index.md' : name;
}

function importPages(docsDir, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const pages = listMarkdown(docsDir);
  for (const name of pages) {
    const text = fs.readFileSync(path.join(docsDir, name), 'utf8');
    fs.writeFileSync(path.join(outDir, outputName(name)), convertMarkdown(text, docsDir));
  }
  return pages.length;
}

// Converts docsify's _sidebar.md (nested Markdown list) to the nav.json format used by generate.mjs.
function sidebarToNav(text) {
  const root = [];
  const stack = [{ indent: -1, items: root }];
  for (const line of text.replace(/\r\n/g, '\n').split('\n')) {
    const match = line.match(/^(\s*)[-*]\s+(.*)$/);
    if (!match)
      continue;
    const indent = match[1].length;
    const content = match[2].trim();
    while (stack[stack.length - 1].indent >= indent)
      stack.pop();
    const link = content.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    const item = link
      ? { text: link[1], link: rewriteLinkTarget(link[2]) }
      : { text: content, items: [] };
    stack[stack.length - 1].items.push(item);
    if (item.items)
      stack.push({ indent, items: item.items });
  }
  return root;
}

function copyStatic(docsDir) {
  const publicDir = path.join(SRC_DIR, 'public');
  for (const dir of STATIC_DIRS) {
    const from = path.join(docsDir, dir);
    if (fs.existsSync(from))
      fs.cpSync(from, path.join(publicDir, dir), { recursive: true });
  }
}

function main() {
  const args = process.argv.slice(2);
  const zhIndex = args.indexOf('--zh');
  if (zhIndex !== -1) {
    const docsDir = path.resolve(args[zhIndex + 1] ?? '');
    if (!fs.existsSync(path.join(docsDir, 'README.md')))
      throw new Error('Usage: node scripts/import-docsify.mjs --zh <docs-dir>');
    const count = importPages(docsDir, ZH_DIR);
    console.log(`[import] ${count} Chinese pages written to i18n/zh/.`);
    return;
  }

  const repo = path.resolve(args[0] ?? '');
  const docsDir = path.join(repo, 'docs');
  if (!fs.existsSync(path.join(docsDir, '_sidebar.md')))
    throw new Error('Usage: node scripts/import-docsify.mjs <docsify-repo>');

  fs.rmSync(SRC_DIR, { recursive: true, force: true });
  const count = importPages(docsDir, SRC_DIR);
  copyStatic(docsDir);
  const nav = sidebarToNav(fs.readFileSync(path.join(docsDir, '_sidebar.md'), 'utf8'));
  fs.writeFileSync(NAV_FILE, JSON.stringify(nav, null, 2) + '\n');
  console.log(`[import] ${count} English pages written to src/, sidebar written to scripts/nav.json.`);
}

main();
