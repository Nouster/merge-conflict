---
mot: "TASK"
titre: "Liste de tâches"
niveau: 1
voir_aussi: ["ISSUE"]
docs:
  - titre: "Documentation GitHub – Liste de tâches"
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues
defis:
  - affirmation: "Cocher une case ferme le ticket."
    reponse: faux
    explication: "Cela ne ferme rien."
    phrase: "Créer des cases jamais mises à jour."
  - affirmation: "`- [x]` coche la case."
    reponse: vrai
    explication: "`- [ ]` crée une case."
    phrase: "`- [ ]` crée une case."
---

## Définition

Une **task list** est une liste **à cases à cocher** dans un ticket ou une PR.

## Analogie

La liste de courses.

## En pratique

```bash
gh issue create --title "Version 2" --body "- [ ] tests"
```

## Pièges courants

- Créer des cases jamais mises à jour.
- Mettre une tâche énorme dans une case.

## À retenir

- `- [ ]` crée une case.
- L'avancement s'affiche.
