// Checks content.json before it is published. Run: node scripts/validate.mjs
// Mirrors the rules in content.schema.json, plus checks a schema can't express
// (unique ids). The app runs the same checks and ignores content that fails them.
import { existsSync, readFileSync } from 'node:fs';

// Where GitHub Pages serves this repo.
const SITE = 'https://oaattia.github.io/little-words-content/';

const errors = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);
const isText = (v) => typeof v === 'string' && v.trim().length > 0;

let content;
try {
  content = JSON.parse(readFileSync(new URL('../content.json', import.meta.url), 'utf8'));
} catch (error) {
  console.error(`content.json is not valid JSON:\n  ${error.message}`);
  process.exit(1);
}

const CATEGORY_KEYS = new Set(['id', 'title', 'emoji', 'color', 'noArticle', 'words']);
const WORD_KEYS = new Set(['id', 'text', 'emoji', 'label', 'say', 'count', 'imageUrl']);

if (content.schemaVersion !== 1) fail('schemaVersion', 'must be 1');
if (!isText(content.contentVersion)) fail('contentVersion', 'must be a non-empty string');
if (!Array.isArray(content.categories) || content.categories.length === 0) {
  fail('categories', 'must be a non-empty list');
} else {
  const categoryIds = new Set();
  content.categories.forEach((c, ci) => {
    const where = `categories[${ci}] (${c?.id ?? '?'})`;
    for (const key of Object.keys(c ?? {})) if (!CATEGORY_KEYS.has(key)) fail(where, `unknown field "${key}" (typo?)`);
    if (!/^[a-z0-9-]+$/.test(c?.id ?? '')) fail(where, 'id must be lowercase letters, digits or dashes');
    if (categoryIds.has(c?.id)) fail(where, `duplicate category id "${c.id}"`);
    categoryIds.add(c?.id);
    if (!isText(c?.title)) fail(where, 'title is required');
    if (!isText(c?.emoji)) fail(where, 'emoji is required');
    if (!/^#[0-9A-Fa-f]{6}$/.test(c?.color ?? '')) fail(where, 'color must look like #FFD166');
    if (c?.noArticle !== undefined && typeof c.noArticle !== 'boolean') fail(where, 'noArticle must be true or false');
    if (!Array.isArray(c?.words) || c.words.length < 2) {
      fail(where, 'needs at least 2 words');
      return;
    }
    const wordIds = new Set();
    c.words.forEach((w, wi) => {
      const wWhere = `${where} words[${wi}] (${w?.text ?? '?'})`;
      for (const key of Object.keys(w ?? {})) if (!WORD_KEYS.has(key)) fail(wWhere, `unknown field "${key}" (typo?)`);
      if (!isText(w?.id)) fail(wWhere, 'id is required');
      if (wordIds.has(w?.id)) fail(wWhere, `duplicate word id "${w.id}" in this category`);
      wordIds.add(w?.id);
      if (!isText(w?.text)) fail(wWhere, 'text is required');
      if (!isText(w?.emoji)) fail(wWhere, 'emoji is required');
      for (const key of ['label', 'say']) if (w?.[key] !== undefined && !isText(w[key])) fail(wWhere, `${key} must be non-empty text`);
      if (w?.count !== undefined && !(Number.isInteger(w.count) && w.count >= 1 && w.count <= 20)) fail(wWhere, 'count must be a whole number 1–20');
      if (w?.imageUrl !== undefined && !/^https:\/\//.test(w.imageUrl)) fail(wWhere, 'imageUrl must start with https://');
      // Pictures hosted on this site must actually exist in the repo (catches typos in file names).
      if (typeof w?.imageUrl === 'string' && w.imageUrl.startsWith(SITE)) {
        const file = w.imageUrl.slice(SITE.length);
        if (!existsSync(new URL(`../${file}`, import.meta.url))) fail(wWhere, `imageUrl points to "${file}", which is not in the repo`);
      }
    });
  });
}

if (errors.length) {
  console.error(`content.json has ${errors.length} problem(s):\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
const words = content.categories.reduce((n, c) => n + c.words.length, 0);
console.log(`content.json OK: ${content.categories.length} categories, ${words} words (version ${content.contentVersion})`);
