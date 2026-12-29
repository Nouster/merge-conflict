// #723 Le bloc « en pratique » de la carte pull request, tiré du code de la fiche du mot. Sans DOM.
export interface ExampleLine {
  kind: "note" | "cmd" | "code";
  text: string;
}

/** Shell : les 2 premières commandes, chacune avec son commentaire au-dessus ; sinon les 5 premières lignes. */
export function exampleLines(code: string, lang = ""): ExampleLine[] {
  const lines = code.split("\n").filter((l) => l.trim());
  const shell = /\b(language-)?(bash|sh|shell|console)\b/.test(lang) || /^(git|npm|docker|kubectl|curl) /.test(lines[0] ?? "");
  if (!shell) return lines.slice(0, 5).map((text) => ({ kind: "code", text }));
  const out: ExampleLine[] = [];
  let above = "", commands = 0;
  for (const l of lines) {
    if (l.startsWith("#")) { above = l.replace(/^#\s*/, ""); continue; }
    const [, cmd, note] = l.match(/^(.*?)\s{2,}#\s*(.*)$/) ?? [null, l, ""];
    if (note || above) out.push({ kind: "note", text: `# ${note || above}` });
    out.push({ kind: "cmd", text: cmd! });
    above = "";
    if (++commands === 2) break;
  }
  return out;
}
