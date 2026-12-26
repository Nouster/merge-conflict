---
mot: "WIKI"
titre: "Wiki du dépôt"
niveau: 1
voir_aussi: ["README", "PAGES"]
docs:
  - titre: "Documentation GitLab – Wiki du dépôt"
    url: https://docs.gitlab.com/user/project/wiki/
defis:
  - affirmation: "Le wiki est inclus dans le clone du projet."
    reponse: faux
    explication: "Il se clone séparément."
    phrase: "Laisser le wiki vieillir à côté du code."
  - affirmation: "On peut l'activer dans les réglages."
    reponse: vrai
    explication: "Le wiki a son propre dépôt."
    phrase: "Le wiki a son propre dépôt."
---

## Définition

Le **wiki** est une **documentation en plusieurs pages** rattachée au projet, stockée dans son propre dépôt Git.

## Analogie

Un classeur de fiches à côté du livre principal.

## En pratique

```bash
git clone https://github.com/ada/projet.wiki.git
gh repo edit --enable-wiki
```

## Pièges courants

- Laisser le wiki vieillir à côté du code.
- Y placer ce qui devrait être relu avec le code.

## À retenir

- Le wiki a son propre dépôt.
- Il complète le README.
