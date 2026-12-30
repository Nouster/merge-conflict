---
mot: MERGE
titre: "Merge"
niveau: 2
voir_aussi: [VERSION, BUILD, ERROR]
docs:
  - titre: "Documentation Git – Merge"
    url: https://git-scm.com/docs/git-merge
defis:
  - affirmation: "Une CI reste utile après un merge sans conflit."
    reponse: vrai
    explication: "Un conflit demande une décision humaine."
    phrase: "Réunit deux historiques."
  - affirmation: "Un merge sans conflit garantit que le code marche."
    reponse: faux
    explication: "Laisser des marqueurs de conflit casse le build."
    phrase: "Un merge sans conflit peut quand même casser le code : la CI reste nécessaire."
---

## Définition

Le **merge** réunit les changements d'une branche dans une autre. Un conflit demande une décision humaine.

## Analogie

Deux affluents qui se rejoignent.

## En pratique

```bash
git switch main
git merge feat/panier
```

## Pièges courants

- Un merge sans conflit peut quand même casser le code : la CI reste nécessaire.
- Laisser des marqueurs de conflit casse le build.

## À retenir

- Réunit deux historiques.
- Le conflit se résout à la main.
