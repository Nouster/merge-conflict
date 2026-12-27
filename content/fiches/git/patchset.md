---
mot: "PATCHSET"
titre: "Série de correctifs"
niveau: 2
voir_aussi: [RANGE, SIGN]
docs:
  - titre: "Documentation Git – Série de correctifs"
    url: https://git-scm.com/docs/git-format-patch
defis:
  - affirmation: "`git format-patch` produit un seul fichier pour toute la série par défaut."
    reponse: faux
    explication: "Il en produit un par commit."
    phrase: "Envoyer des correctifs dans le désordre."
  - affirmation: "`git am` les applique."
    reponse: vrai
    explication: "Chaque correctif vient d'un commit."
    phrase: "Chaque correctif vient d'un commit."
---

## Définition

Un **patchset** est une **suite de correctifs** relus ensemble.

## Analogie

Les chapitres d'un même manuscrit.

## En pratique

```bash
git format-patch -3
git am *.patch
```

## Pièges courants

- Envoyer des correctifs dans le désordre.
- Mélanger plusieurs sujets dans une série.

## À retenir

- Chaque correctif vient d'un commit.
- Ils s'appliquent dans l'ordre.
