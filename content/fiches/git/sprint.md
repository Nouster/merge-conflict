---
mot: "SPRINT"
titre: "Sprint"
niveau: 1
voir_aussi: ["ROADMAP"]
docs:
  - titre: "Documentation GitHub – Sprint"
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues
defis:
  - affirmation: "Un sprint n'a pas de date de fin."
    reponse: faux
    explication: "Sa durée est fixée."
    phrase: "Ajouter des tâches sans cesse en cours de sprint."
  - affirmation: "Un jalon peut représenter un sprint."
    reponse: vrai
    explication: "Un sprint a une durée fixe."
    phrase: "Un sprint a une durée fixe."
---

## Définition

Un **sprint** est une **période courte et fixe** pendant laquelle l'équipe livre des tickets choisis.

## Analogie

Une course courte avec un but précis.

## En pratique

```bash
gh issue list --milestone "Sprint 3"
```

## Pièges courants

- Ajouter des tâches sans cesse en cours de sprint.
- Confondre sprint et version publiée.

## À retenir

- Un sprint a une durée fixe.
- On choisit les tickets au début.
