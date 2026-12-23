// #206 Paires de notions souvent confondues : vérifications du contenu.
// words : tous les mots des grilles ({ theme, level, answer, confusion? }) ; pairs : content/confusions.json (pairs).
// mysteries : réponses des mots mystère. Un partenaire qui n'existe qu'en mot mystère (ex. MERGE) est accepté :
// on ne peut pas se tromper sur lui en le tapant, donc pas de confusion inverse à exiger.

/** Erreurs de cohérence entre les champs `confusion` des mots et les paires de content/confusions.json. */
export function confusionErrors(words, pairs, mysteries = []) {
  const mystery = new Set(mysteries);
  const errors = [];
  const byAnswer = new Map();
  for (const w of words) byAnswer.set(w.answer, [...(byAnswer.get(w.answer) ?? []), w]);
  const pairOf = (a, b) => pairs.find((p) => p.words.includes(a) && p.words.includes(b));
  for (const w of words.filter((x) => x.confusion)) {
    const where = `${w.theme}-${w.level} ${w.answer}`;
    const c = w.confusion;
    if (!c.with || typeof c.with !== "string") errors.push(`${where} : confusion.with manquant`);
    if (!c.hint || !String(c.hint).trim()) errors.push(`${where} : la bulle hint: est vide`);
    if (c.with === w.answer) errors.push(`${where} : un mot ne peut pas être confondu avec lui-même`);
    const partners = byAnswer.get(c.with) ?? [];
    if (!partners.length && mystery.has(c.with)) {
      // partenaire mot mystère seulement : pas de sens inverse
    } else if (!partners.length) errors.push(`${where} : ${c.with} n'est dans aucune grille`);
    else if (!partners.some((p) => p.confusion?.with === w.answer)) errors.push(`${where} : ${c.with} n'a pas la confusion inverse (${c.with} → ${w.answer})`);
    const pair = pairOf(w.answer, c.with);
    if (!pair) errors.push(`${where} : paire ${w.answer} / ${c.with} absente de content/confusions.json`);
    else if (pair.theme !== w.theme) errors.push(`${where} : la paire ${w.answer} / ${c.with} est rattachée à la branche « ${pair.theme} », pas « ${w.theme} »`);
  }
  for (const p of pairs) {
    const name = p.words.join(" / ");
    if (p.words.length !== 2) {
      errors.push(`paire ${name} : il faut exactement deux mots`);
      continue;
    }
    for (const m of p.words) {
      if (p.code?.[m]?.length && ![p.code[m]].flat().join("").trim()) errors.push(`paire ${name} : code de ${m} vide`);
      if (!p.def?.[m]?.trim()) errors.push(`paire ${name} : définition de ${m} manquante`);
      if (!p.code?.[m]?.length) errors.push(`paire ${name} : code de ${m} manquant`);
      if (p.extra && !p.extra[m]?.trim()) errors.push(`paire ${name} : ligne « ${p.extra.label} » de ${m} manquante`);
      if (mystery.has(m) && !words.some((w) => w.answer === m)) continue;
      if (!words.some((w) => w.answer === m && w.confusion?.with === p.words.find((x) => x !== m)))
        errors.push(`paire ${name} : aucun mot ${m} de grille ne porte cette confusion`);
    }
    if (!p.code?.label) errors.push(`paire ${name} : code.label manquant`);
    if (!p.memo?.trim()) errors.push(`paire ${name} : « pour s'en souvenir » manquant`);
  }
  return errors;
}
