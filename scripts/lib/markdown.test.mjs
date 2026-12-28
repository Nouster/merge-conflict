import { test } from "node:test";
import assert from "node:assert/strict";
import { renderMarkdown, inline, highlightJava } from "./markdown.mjs";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseFiche } from "./fiches.mjs";

test("le texte est échappé (pas de HTML injecté)", () => {
  assert.equal(renderMarkdown("<script>alert(1)</script>"), "<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>");
});
test("code en ligne, gras, italique", () => {
  assert.equal(inline("Le mot-clé `extends` est **important**, *vraiment*."), "Le mot-clé <code>extends</code> est <strong>important</strong>, <em>vraiment</em>.");
});
test("pas d'italique ni de gras dans le code en ligne", () => {
  assert.equal(inline("`a * b * c`"), "<code>a * b * c</code>");
});
test("listes à puces et paragraphes", () => {
  assert.equal(renderMarkdown("Intro.\n\n- un\n- deux\n\nFin."), "<p>Intro.</p>\n<ul><li>un</li><li>deux</li></ul>\n<p>Fin.</p>");
});
test("bloc java coloré et échappé", () => {
  const html = renderMarkdown('```java\nclass A { String s = "<b>"; } // note\n```');
  assert.match(html, /<pre class="code" data-lang="java">/);
  assert.match(html, /<span class="tk-k">class<\/span>/);
  assert.match(html, /<span class="tk-s">&quot;&lt;b&gt;&quot;<\/span>/);
  assert.match(html, /<span class="tk-c">\/\/ note<\/span>/);
});
test("annotations et types", () => {
  const h = highlightJava("@Override String nom() { return null; }");
  assert.match(h, /<span class="tk-a">@Override<\/span>/);
  assert.match(h, /<span class="tk-t">String<\/span>/);
  assert.match(h, /<span class="tk-k">null<\/span>/);
});

import { highlightSql, highlightBash, highlightYaml, highlightDockerfile, highlightHttp, highlightJson, highlightHtml, highlightJs, highlightIni, highlightHcl, highlightPython } from "./markdown.mjs";
test("#30 coloration SQL (mots-clés insensibles à la casse, chaînes échappées)", () => {
  const h = highlightSql("SELECT nom FROM eleve WHERE nom = '<b>'; -- fin");
  assert.match(h, /<span class="tk-k">SELECT<\/span>/);
  assert.match(h, /<span class="tk-s">&#39;&lt;b&gt;&#39;<\/span>/);
  assert.match(h, /<span class="tk-c">-- fin<\/span>/);
});
test("#30 coloration shell, YAML et Dockerfile", () => {
  assert.match(highlightBash('git commit -m "msg" # ok'), /<span class="tk-k">git<\/span>.*<span class="tk-a">-m<\/span>.*<span class="tk-s">&quot;msg&quot;<\/span>.*<span class="tk-c"># ok<\/span>/);
  assert.match(highlightYaml("jobs:\n  build:\n    runs-on: ubuntu-latest"), /<span class="tk-k">  build<\/span>/);
  assert.match(highlightDockerfile("FROM eclipse-temurin:21\nRUN echo ok"), /<span class="tk-k">FROM<\/span>.*<span class="tk-k">RUN<\/span>/s);
});
test("#186 coloration HTTP et JSON", () => {
  const h = highlightHttp('POST /api/commandes HTTP/1.1\nContent-Type: application/json\n\n{"id": 42}');
  assert.match(h, /<span class="tk-k">POST<\/span>.*<span class="tk-k">HTTP\/1.1<\/span>/);
  assert.match(h, /<span class="tk-a">Content-Type<\/span>/);
  assert.match(h, /<span class="tk-s">&quot;id&quot;<\/span>: <span class="tk-n">42<\/span>/);
  assert.match(highlightHttp("HTTP/1.1 404 Not Found"), /<span class="tk-n">404<\/span>/);
  const j = highlightJson('{"nom": "Ada", "actif": true, "age": 36}');
  assert.match(j, /<span class="tk-a">&quot;nom&quot;<\/span>: <span class="tk-s">&quot;Ada&quot;<\/span>/);
  assert.match(j, /<span class="tk-k">true<\/span>.*<span class="tk-n">36<\/span>/);
});
test("#193 coloration HTML et JavaScript (le code est échappé)", () => {
  const h = highlightHtml('<p class="note">Bonjour</p>');
  assert.match(h, /&lt;<span class="tk-k">p<\/span> <span class="tk-a">class<\/span>=<span class="tk-s">&quot;note&quot;<\/span>&gt;/);
  assert.match(h, /&lt;\/<span class="tk-k">p<\/span>&gt;/);
  const j = highlightJs('const el = document.querySelector("#avis"); // ok\nel.textContent = `${42}`;');
  assert.match(j, /<span class="tk-k">const<\/span> el/);
  assert.match(j, /<span class="tk-s">&quot;#avis&quot;<\/span>/);
  assert.match(j, /<span class="tk-c">\/\/ ok<\/span>/);
});
test("#30 un bloc sql est coloré dans le rendu", () => {
  assert.match(renderMarkdown("```sql\nSELECT 1;\n```"), /<pre class="code" data-lang="sql"><code><span class="tk-k">SELECT<\/span>/);
});

test("#233 gras autour du code : les ** restent appariés", () => {
  assert.equal(inline("**`git merge`** réunit (**fast-forward**)."), "<strong><code>git merge</code></strong> réunit (<strong>fast-forward</strong>).");
  assert.equal(inline("`a*b*c` et *ici*"), "<code>a*b*c</code> et <em>ici</em>");
});

test("#233 aucune fiche n'affiche de ** ou de * restés bruts", () => {
  const dir = join(import.meta.dirname, "..", "..", "content", "fiches");
  for (const t of readdirSync(dir).filter((x) => !x.includes(".")))
    for (const f of readdirSync(join(dir, t))) {
      const { sections } = parseFiche(readFileSync(join(dir, t, f), "utf8"));
      for (const body of sections.values()) {
        const html = renderMarkdown(body).replace(/<pre[\s\S]*?<\/pre>/g, "").replace(/<code>[^<]*<\/code>/g, "");
        assert.ok(!html.includes("**"), `${t}/${f} : ** brut`);
      }
    }
});

test("#194 coloration INI et HCL", () => {
  const i = highlightIni("[web]\nweb1.example.com ansible_user=ada\n# commentaire");
  assert.match(i, /<span class="tk-k">\[web\]<\/span>/);
  assert.match(i, /<span class="tk-c"># commentaire<\/span>/);
  const h = highlightHcl('resource "aws_instance" "web" {\n  instance_type = "t3.micro"\n  count = 2\n}');
  assert.match(h, /<span class="tk-k">resource<\/span>/);
  assert.match(h, /<span class="tk-a">\s*instance_type<\/span> = <span class="tk-s">&quot;t3.micro&quot;<\/span>/);
  assert.match(h, /<span class="tk-n">2<\/span>/);
});

test("#719 coloration Python : # dans une chaîne, triples guillemets, décorateur, échappement", () => {
  const h = highlightPython('@app.route("/a#b")\ndef f(x):\n    """Doc\n    # pas un commentaire"""\n    return f"<{x}>" if x is not None else 3.5  # fin');
  assert.match(h, /<span class="tk-a">@app\.route<\/span>/);
  assert.match(h, /<span class="tk-s">&quot;\/a#b&quot;<\/span>/);
  assert.match(h, /<span class="tk-s">&quot;&quot;&quot;Doc\n    # pas un commentaire&quot;&quot;&quot;<\/span>/);
  assert.match(h, /<span class="tk-s">f&quot;&lt;\{x\}&gt;&quot;<\/span>/);
  for (const k of ["def", "return", "is", "not", "None"]) assert.ok(h.includes(`<span class="tk-k">${k}</span>`), k);
  assert.match(h, /<span class="tk-n">3\.5<\/span>/);
  assert.match(h, /<span class="tk-c"># fin<\/span>$/);
  assert.match(renderMarkdown("```python\nx = a @ b\n```"), /data-lang="python"><code>x = a @ b<\/code>/);
});
