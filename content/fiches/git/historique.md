---
mot: "HISTORIQUE"
titre: "Historique des commits"
niveau: 1
voir_aussi: ["LOG", "GRAPHE", "PARENT"]
docs:
  - titre: "Documentation Git – Historique des commits"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "L'historique n'est stocké que sur le serveur."
    reponse: faux
    explication: "Il est aussi dans chaque clone."
    phrase: "Réécrire un historique déjà partagé avec d'autres."
  - affirmation: "`git log` l'affiche."
    reponse: vrai
    explication: "Chaque commit pointe vers son parent."
    phrase: "Chaque commit pointe vers son parent."
---

## Définition

L'**historique** est la suite des commits **accessibles depuis un point**, chacun relié à son ou ses parents.

## Analogie

L'album photo d'une famille, page après page.

## En pratique

```bash
git log --oneline
git log --stat
```

## Pièges courants

- Réécrire un historique déjà partagé avec d'autres.
- Croire que l'historique n'existe que sur le serveur.

## À retenir

- Chaque commit pointe vers son parent.
- Chaque clone contient tout l'historique.
