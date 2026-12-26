---
mot: "SYMREF"
titre: "Référence symbolique"
niveau: 3
voir_aussi: [SYMBOLIC, PSEUDOREF]
docs:
  - titre: "Documentation Git – Référence symbolique"
    url: https://git-scm.com/docs/git-symbolic-ref
defis:
  - affirmation: "Une symref contient directement une empreinte."
    reponse: faux
    explication: "Elle contient un chemin."
    phrase: "La modifier avec `update-ref` par mégarde."
  - affirmation: "La branche par défaut du distant en est une."
    reponse: vrai
    explication: "Elle contient un nom de référence."
    phrase: "Elle contient un nom de référence."
---

## Définition

Une **symref** est une référence qui **désigne une autre référence**.

## Analogie

Un panneau qui renvoie à un autre panneau.

## En pratique

```bash
git symbolic-ref HEAD
git ls-remote --symref origin HEAD
```

## Pièges courants

- La modifier avec `update-ref` par mégarde.
- Croire qu'elle contient un SHA.

## À retenir

- Elle contient un nom de référence.
- `HEAD` en est une.
