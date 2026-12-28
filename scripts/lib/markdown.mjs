// Mini rendu Markdown des fiches, fait au moment du build (aucun Markdown ni HTML brut n'arrive au navigateur).
// Gère seulement ce que les fiches utilisent : paragraphes, listes à puces, **gras**, *italique*,
// `code`, blocs ```java, sql, bash, yaml, dockerfile, http, json, html, javascript, ini, hcl, xml, properties, python, text (avec coloration simple). Tout le texte est échappé.

const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Mise en forme en ligne : `code`, **gras**, *italique* (le texte est échappé d'abord). */
export function inline(text) {
  // #233 Le code est mis de côté avant le gras : « **`git merge`** » garde ses deux ** appariés
  const codes = [];
  return esc(text.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`))
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>")
    .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[Number(i)])}</code>`);
}

const JAVA_KEYWORDS = new Set(
  "abstract boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public record return short static super switch synchronized this throw throws try var void volatile while true false null".split(" "),
);

/** Coloration Java très simple : commentaires, chaînes, annotations, mots-clés, nombres. */
export function highlightJava(code) {
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)')|(@[A-Za-z]+)|\b([A-Za-z_][A-Za-z0-9_]*)\b|\b(\d[\d_]*(?:\.\d+)?[LlFfDd]?)\b/g;
  let out = "";
  let last = 0;
  for (const m of code.matchAll(re)) {
    out += esc(code.slice(last, m.index));
    const [tok, comment, str, annot, word, num] = m;
    if (comment) out += `<span class="tk-c">${esc(tok)}</span>`;
    else if (str) out += `<span class="tk-s">${esc(tok)}</span>`;
    else if (annot) out += `<span class="tk-a">${esc(tok)}</span>`;
    else if (word && JAVA_KEYWORDS.has(word)) out += `<span class="tk-k">${tok}</span>`;
    else if (word && /^[A-Z]/.test(word)) out += `<span class="tk-t">${tok}</span>`;
    else if (num) out += `<span class="tk-n">${tok}</span>`;
    else out += esc(tok);
    last = m.index + tok.length;
  }
  return out + esc(code.slice(last));
}

/** Colore avec une expression dont les groupes sont, dans l'ordre : commentaire, chaîne, mot-clé, nombre, variable. */
function highlightWith(code, re, isKeyword = () => true) {
  let out = "";
  let last = 0;
  for (const m of code.matchAll(re)) {
    out += esc(code.slice(last, m.index));
    const [tok, comment, str, kw, num, variable] = m;
    if (comment) out += `<span class="tk-c">${esc(tok)}</span>`;
    else if (str) out += `<span class="tk-s">${esc(tok)}</span>`;
    else if (kw && isKeyword(kw)) out += `<span class="tk-k">${esc(tok)}</span>`;
    else if (num) out += `<span class="tk-n">${esc(tok)}</span>`;
    else if (variable) out += `<span class="tk-a">${esc(tok)}</span>`;
    else out += esc(tok);
    last = m.index + tok.length;
  }
  return out + esc(code.slice(last));
}

const SQL_KEYWORDS = new Set(
  ("select from where and or not null is in like between insert into values update set delete create table primary key foreign references " +
    "unique default check index view drop alter add column join inner left right full outer on as group by having order asc desc limit " +
    "offset distinct union all exists case when then else end begin commit rollback transaction trigger procedure function returns " +
    "integer int varchar text real numeric date boolean count sum avg min max cascade constraint savepoint grant revoke with").split(" "),
);
export const highlightSql = (code) =>
  highlightWith(code, /(--[^\n]*)|('(?:[^']|'')*')|\b([A-Za-z_][A-Za-z0-9_]*)\b|\b(\d+(?:\.\d+)?)\b|(\?)/g, (w) => SQL_KEYWORDS.has(w.toLowerCase()));

const BASH_KEYWORDS = new Set("git if then else fi for do done while case esac in echo cd export function return exit docker npm mvn java".split(" "));
export const highlightBash = (code) =>
  highlightWith(code, /(#[^\n]*)|("(?:[^"\\]|\\.)*"|'[^']*')|(?<![\w-])([a-z][a-z0-9-]*)\b|\b(\d+)\b|(\$\{?[A-Za-z_][A-Za-z0-9_]*\}?|--?[a-z][a-z0-9-]*)/g, (w) => BASH_KEYWORDS.has(w));

export const highlightYaml = (code) =>
  highlightWith(code, /(#[^\n]*)|("(?:[^"\\]|\\.)*"|'[^']*')|^(\s*-?\s*[A-Za-z_][\w.-]*)(?=:)|\b(\d+(?:\.\d+)?)\b|(\$\{\{[^}]*\}\})/gm);

const DOCKER = new Set("FROM RUN CMD ENTRYPOINT COPY ADD WORKDIR ENV ARG EXPOSE USER VOLUME LABEL HEALTHCHECK AS".split(" "));
export const highlightDockerfile = (code) =>
  highlightWith(code, /(#[^\n]*)|("(?:[^"\\]|\\.)*")|\b([A-Z]+)\b|\b(\d+)\b|(\$\{?[A-Za-z_][A-Za-z0-9_]*\}?)/g, (w) => DOCKER.has(w));

// #186 HTTP : méthode et version en mot-clé, noms d'en-têtes en variable, codes de statut en nombre, corps JSON
export const highlightHttp = (code) =>
  highlightWith(code, /(\u0000)|("(?:[^"\\]|\\.)*")|\b(GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS|HTTP\/(?:1\.1|2|3))(?![\w/])|\b(\d+(?:\.\d+)?)\b|^([A-Za-z][A-Za-z0-9-]*)(?=:)/gm);

export const highlightJson = (code) =>
  highlightWith(code, /(\u0000)|("(?:[^"\\]|\\.)*")(?!\s*:)|\b(true|false|null)\b|(-?\b\d+(?:\.\d+)?)\b|("(?:[^"\\]|\\.)*")(?=\s*:)/g);

// #194 INI (inventaire Ansible) : sections entre crochets, clés, commentaires ; HCL (Terraform) : blocs, attributs, booléens
export const highlightIni = (code) =>
  highlightWith(code, /([#;][^\n]*)|("(?:[^"\\]|\\.)*")|^(\[[^\]\n]+\])|\b(\d+)\b|(?<=\s|^)([A-Za-z_][\w.-]*)(?==)/gm, () => true);

export const highlightHcl = (code) =>
  highlightWith(code, /(#[^\n]*|\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|\b(resource|variable|output|provider|terraform|data|module|locals|backend|required_providers|import|true|false|null)\b|\b(\d+(?:\.\d+)?)\b|^(\s*[A-Za-z_][\w-]*)(?=\s*=)/gm);

// #193 JavaScript : mots-clés, chaînes (y compris `gabarits`), commentaires, nombres
const JS_KEYWORDS = new Set("async await break case catch class const continue default delete do else export extends false finally for function if import in instanceof let new null of return switch this throw true try typeof undefined var void while".split(" "));
export const highlightJs = (code) =>
  highlightWith(code, /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b([A-Za-z_$][\w$]*)\b|\b(\d+(?:\.\d+)?)\b/g, (w) => JS_KEYWORDS.has(w));

// #193 HTML : commentaires, valeurs d'attributs, noms de balises
export const highlightHtml = (code) =>
  highlightWith(code, /(<!--[\s\S]*?-->)|("[^"]*"|'[^']*')|(?<=<\/?)([a-zA-Z][a-zA-Z0-9-]*)|(\u0000)|(\b[a-z-]+(?==))/g);

// #719 Python : commentaires, chaînes (préfixes f, r, b ; triples guillemets), mots-clés, nombres, décorateurs
const PYTHON_KEYWORDS = new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
export const highlightPython = (code) =>
  highlightWith(
    code,
    /(#[^\n]*)|((?:\b[rRbBuUfF]{1,2})?(?:"""(?:\\[\s\S]|(?!""")[^\\])*"""|\x27\x27\x27(?:\\[\s\S]|(?!\x27\x27\x27)[^\\])*\x27\x27\x27|"(?:[^"\\\n]|\\[\s\S])*"|\x27(?:[^\x27\\\n]|\\[\s\S])*\x27))|\b([A-Za-z_]\w*)\b|\b(0[xXoObB][\da-fA-F_]+|\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?\d+)?[jJ]?)(?!\w)|(?<=^[ \t]*)(@[A-Za-z_][\w.]*)/gm,
    (w) => PYTHON_KEYWORDS.has(w),
  );

const HIGHLIGHT = { java: (c) => highlightJava(c), sql: highlightSql, bash: highlightBash, yaml: highlightYaml, dockerfile: highlightDockerfile, http: highlightHttp, json: highlightJson, html: highlightHtml, javascript: highlightJs, ini: highlightIni, hcl: highlightHcl, xml: highlightHtml, properties: highlightIni, python: highlightPython };

/** Rend le contenu d'une section en HTML. */
export function renderMarkdown(md) {
  const lines = md.replace(/\r/g, "").split("\n");
  const html = [];
  let para = [];
  let list = null;
  const flushPara = () => {
    if (para.length) html.push(`<p>${inline(para.join(" "))}</p>`);
    para = [];
  };
  const flushList = () => {
    if (list) html.push(`<ul>${list.map((li) => `<li>${inline(li)}</li>`).join("")}</ul>`);
    list = null;
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fence = line.match(/^```(\w*)\s*$/);
    if (fence) {
      flushPara();
      flushList();
      const code = [];
      for (i++; i < lines.length && !/^```\s*$/.test(lines[i]); i++) code.push(lines[i]);
      const src = code.join("\n");
      const lang = fence[1] || "text";
      html.push(`<pre class="code" data-lang="${esc(lang)}"><code>${HIGHLIGHT[lang] ? HIGHLIGHT[lang](src) : esc(src)}</code></pre>`);
      continue;
    }
    const item = line.match(/^- (.*)$/);
    if (item) {
      flushPara();
      (list ??= []).push(item[1]);
      continue;
    }
    if (!line.trim()) {
      flushPara();
      flushList();
      continue;
    }
    if (list && /^\s{2,}\S/.test(line)) {
      list[list.length - 1] += " " + line.trim();
      continue;
    }
    flushList();
    para.push(line.trim());
  }
  flushPara();
  flushList();
  return html.join("\n");
}
