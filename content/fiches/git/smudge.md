---
mot: "SMUDGE"
titre: "Filtre smudge"
niveau: 3
voir_aussi: [FILTER, LFS]
docs:
  - titre: "Documentation Git – Filtre smudge"
    url: https://git-scm.com/docs/gitattributes
defis:
  - affirmation: "Le filtre smudge s'applique au moment du commit."
    reponse: faux
    explication: "C'est clean."
    phrase: "Écrire un filtre qui n'est pas réversible."
  - affirmation: "Git LFS s'en sert."
    reponse: vrai
    explication: "Il agit à l'extraction."
    phrase: "Il agit à l'extraction."
---

## Définition

Le filtre **smudge** **transforme un fichier au checkout** ; `clean` fait l'inverse.

## Analogie

Le maquillage à la sortie des coulisses.

## En pratique

```bash
git config filter.indent.smudge cat
```

## Pièges courants

- Écrire un filtre qui n'est pas réversible.
- Compter sur un filtre que les autres n'ont pas.

## À retenir

- Il agit à l'extraction.
- Il fait paire avec clean.
