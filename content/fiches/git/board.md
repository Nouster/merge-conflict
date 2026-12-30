---
mot: "BOARD"
titre: "Tableau"
niveau: 3
voir_aussi: [ASSIGN, CARD]
docs:
  - titre: "Documentation GitLab – Tableau"
    url: https://docs.gitlab.com/user/project/issue_board/
defis:
  - affirmation: "Un board duplique les tickets."
    reponse: faux
    explication: "Il les affiche seulement."
    phrase: "Multiplier les colonnes."
  - affirmation: "GitHub Projects offre la même vue."
    reponse: vrai
    explication: "Une colonne reflète un état."
    phrase: "Une colonne reflète un état."
---

## Définition

Un **board** range les tickets en **colonnes** pour suivre leur avancement.

## Analogie

Le mur de post-it de l'équipe.

## En pratique

```bash
glab issue board view
```

## Pièges courants

- Multiplier les colonnes.
- Laisser le tableau mentir sur l'état réel.

## À retenir

- Une colonne reflète un état.
- Des labels alimentent les listes.
