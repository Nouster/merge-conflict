---
mot: "ISSUE"
titre: "Issue"
niveau: 1
voir_aussi: ["BUG", "TITRE"]
docs:
  - titre: "Documentation GitLab – Issue"
    url: https://docs.gitlab.com/user/project/issues/
defis:
  - affirmation: "Une issue contient forcément du code."
    reponse: faux
    explication: "C'est un ticket de description et de discussion."
    phrase: "Ouvrir un ticket sans décrire le résultat attendu."
  - affirmation: "Chaque issue a un numéro."
    reponse: vrai
    explication: "Une issue décrit un besoin ou un problème."
    phrase: "Une issue décrit un besoin ou un problème."
---

## Définition

Une **issue** est un **ticket numéroté** pour décrire un bug, une idée ou une tâche et en discuter.

## Analogie

Une fiche numérotée sur le mur de l'équipe.

## En pratique

```bash
gh issue create --title "Panier vide"
gh issue view 12
```

## Pièges courants

- Ouvrir un ticket sans décrire le résultat attendu.
- Créer un doublon sans avoir cherché.

## À retenir

- Une issue décrit un besoin ou un problème.
- `Closes #12` la ferme à la fusion.
