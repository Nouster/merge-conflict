---
mot: "ASSIGNEE"
titre: "Personne assignée"
niveau: 1
voir_aussi: ["ISSUE", "AUTEUR"]
docs:
  - titre: "Documentation GitLab – Personne assignée"
    url: https://docs.gitlab.com/user/project/issues/managing_issues/
defis:
  - affirmation: "L'auteur d'un ticket en est toujours responsable."
    reponse: faux
    explication: "Le responsable est la personne assignée."
    phrase: "Confondre la personne assignée avec l'auteur du ticket."
  - affirmation: "On peut s'assigner un ticket depuis la ligne de commande."
    reponse: vrai
    explication: "La personne assignée est responsable du suivi."
    phrase: "La personne assignée est responsable du suivi."
---

## Définition

La **personne assignée** est celle qui est **désignée comme responsable** d'un ticket ou d'une demande de fusion.

## Analogie

Le nom inscrit à côté d'une tâche sur le tableau du foyer.

## En pratique

```bash
gh issue create --assignee @me
gh issue edit 12 --add-assignee ada
```

## Pièges courants

- Confondre la personne assignée avec l'auteur du ticket.
- Laisser des tickets assignés à des personnes qui n'y travaillent plus.

## À retenir

- La personne assignée est responsable du suivi.
- Un ticket peut rester sans personne assignée.
