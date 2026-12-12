import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { marked } from 'marked';
import { parseFragment } from 'parse5';
import GithubSlugger from 'github-slugger';

function documentIndex(source) {
  const document = parseFragment(marked.parse(source));
  const anchors = new Set();
  const links = [];
  const slugger = new GithubSlugger();
  const text = (node) => node.nodeName === '#text'
    ? node.value
    : (node.childNodes ?? []).map(text).join('');
  function visit(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]));
    if (attrs.id) anchors.add(attrs.id);
    if (node.tagName === 'a' && attrs.name) anchors.add(attrs.name);
    if (/^h[1-6]$/.test(node.tagName ?? '')) anchors.add(slugger.slug(text(node)));
    if (node.tagName === 'a' && attrs.href !== undefined) links.push(attrs.href);
    if (node.tagName === 'img' && attrs.src !== undefined) links.push(attrs.src);
    for (const child of node.childNodes ?? []) visit(child);
  }
  visit(document);
  return { anchors, links };
}

function isWithin(root, target) {
  const relative = path.relative(root, target);
  return !path.isAbsolute(relative) && relative !== '..' && !relative.startsWith(`..${path.sep}`);
}

function hasExactCase(root, target) {
  let current = root;
  for (const part of path.relative(root, target).split(path.sep).filter(Boolean)) {
    if (!fs.readdirSync(current).includes(part)) return false;
    current = path.join(current, part);
  }
  return true;
}

export function checkMarkdownLinks(directory, files) {
  const root = fs.realpathSync(directory);
  const cache = new Map();
  const errors = [];
  let localLinks = 0;
  let externalLinks = 0;
  const index = (filename) => {
    if (!cache.has(filename)) cache.set(filename, documentIndex(fs.readFileSync(filename, 'utf8')));
    return cache.get(filename);
  };

  for (const file of files) {
    const filename = path.resolve(root, file);
    if (!isWithin(root, filename) || !isWithin(root, fs.realpathSync(filename))) {
      errors.push(`${file}: document is outside the repository`);
      continue;
    }
    for (const href of index(filename).links) {
      try {
        if (/^(?:https?:|mailto:|\/\/)/i.test(href)) {
          const url = new URL(href, 'https://example.invalid/');
          if (url.username || url.password) throw new Error('URL contains credentials');
          externalLinks += 1;
          continue;
        }
        if (/^[a-z][a-z0-9+.-]*:/i.test(href)) throw new Error('unsupported link scheme');
        const base = pathToFileURL(href.startsWith('/') ? `${root}${path.sep}` : filename);
        const url = new URL(href.startsWith('/') ? `.${href}` : href, base);
        const target = fileURLToPath(url);
        if (!isWithin(root, target)) throw new Error('target is outside the repository');
        if (!fs.existsSync(target)) throw new Error('target does not exist');
        if (!isWithin(root, fs.realpathSync(target))) throw new Error('symlink target is outside the repository');
        if (!hasExactCase(root, target)) throw new Error('target path case does not match');
        localLinks += 1;
        let anchorTarget = target;
        if (fs.statSync(target).isDirectory()) anchorTarget = path.join(target, 'README.md');
        if (url.hash && /\.md$/i.test(anchorTarget)) {
          if (!fs.existsSync(anchorTarget)) throw new Error('directory anchor has no README.md');
          if (!isWithin(root, fs.realpathSync(anchorTarget))) throw new Error('anchor target is outside the repository');
          const anchor = decodeURIComponent(url.hash.slice(1));
          if (!index(anchorTarget).anchors.has(anchor)) throw new Error('heading or explicit anchor does not exist');
        }
      } catch (error) {
        errors.push(`${file}: ${href} (${error.message})`);
      }
    }
  }
  return { files: files.length, localLinks, externalLinks, errors };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const root = process.cwd();
  const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], {
    cwd: root, encoding: 'utf8',
  }).split('\0').filter((file) => file.endsWith('.md'));
  const result = checkMarkdownLinks(root, [...new Set(files)]);
  console.log(JSON.stringify(result, null, 2));
  if (result.errors.length > 0) process.exitCode = 1;
}
