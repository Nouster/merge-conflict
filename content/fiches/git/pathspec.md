---
mot: "PATHSPEC"
titre: "Pathspec"
niveau: 3
voir_aussi: [GLOB, ATTRIBUTES]
docs:
  - titre: "Documentation Git – Pathspec"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Un pathspec est une expression régulière."
    reponse: faux
    explication: "C'est un motif à jokers."
    phrase: "Laisser le shell développer le joker."
  - affirmation: "Les guillemets protègent le motif."
    reponse: vrai
    explication: "Il limite une commande à des chemins."
    phrase: "Il limite une commande à des chemins."
---

## Définition

Un **pathspec** est le **motif de chemins** que comprennent les commandes Git.

## Analogie

Le filtre d'une recherche de fichiers.

## En pratique

```bash
git log -- "*.js"
git add ":!dist"
```

## Pièges courants

- Laisser le shell développer le joker.
- Oublier le `--` avant un chemin ambigu.

## À retenir

- Il limite une commande à des chemins.
- `:!` exclut.
