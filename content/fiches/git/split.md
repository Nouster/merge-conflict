---
mot: "SPLIT"
titre: "Vue côte à côte"
niveau: 2
voir_aussi: [HUNK, RANGE]
docs:
  - titre: "Documentation GitHub – Vue côte à côte"
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes-in-a-pull-request
defis:
  - affirmation: "La vue côte à côte change le contenu du diff."
    reponse: faux
    explication: "Elle change seulement l'affichage."
    phrase: "Relire une demande géante au lieu de la découper."
  - affirmation: "On peut passer d'une vue à l'autre."
    reponse: vrai
    explication: "L'avant est à gauche, l'après à droite."
    phrase: "L'avant est à gauche, l'après à droite."
---

## Définition

**Split** désigne la vue d'un diff **côte à côte**, et plus largement le fait de **découper**.

## Analogie

Deux pages ouvertes l'une face à l'autre.

## En pratique

```bash
git diff --word-diff
```

## Pièges courants

- Relire une demande géante au lieu de la découper.
- Oublier que la vue unifiée montre l'ordre exact.

## À retenir

- L'avant est à gauche, l'après à droite.
- De petites demandes se relisent mieux.
