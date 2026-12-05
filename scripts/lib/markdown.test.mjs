import { test } from "node:test";
import assert from "node:assert/strict";
import { renderMarkdown, inline, highlightJava } from "./markdown.mjs";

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
