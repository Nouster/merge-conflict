---
mot: "FILES"
titre: "Onglet Files changed"
niveau: 1
voir_aussi: ["FILE", "DIFF"]
docs:
  - titre: "Documentation GitHub – Onglet Files changed"
    url: https://docs.github.com/en/get-started/learning-about-github/github-glossary
defis:
  - affirmation: "L'onglet montre tout le dépôt."
    reponse: faux
    explication: "Il montre seulement les changements."
    phrase: "Approuver sans ouvrir les fichiers."
  - affirmation: "`gh pr diff` affiche la même chose."
    reponse: vrai
    explication: "La relecture se fait sur les fichiers modifiés."
    phrase: "La relecture se fait sur les fichiers modifiés."
---

## Définition

L'onglet **Files changed** d'une pull request montre **tous les fichiers modifiés** et leurs lignes.

## Analogie

La pile de pages annotées à relire.

## En pratique

```bash
gh pr diff 8
git diff --name-only main
```

## Pièges courants

- Approuver sans ouvrir les fichiers.
- Ouvrir une PR qui touche des dizaines de fichiers sans rapport.

## À retenir

- La relecture se fait sur les fichiers modifiés.
- De petites PR se relisent mieux.
