---
mot: "TASKLIST"
titre: "Liste de tâches"
niveau: 2
voir_aussi: [DRAFT, KEYWORD]
docs:
  - titre: "Documentation GitHub – Liste de tâches"
    url: https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/about-tasklists
defis:
  - affirmation: "Il faut un script pour créer des cases à cocher."
    reponse: faux
    explication: "Le Markdown `- [ ]` suffit."
    phrase: "Cocher une case sans que le travail soit fait."
  - affirmation: "GitHub affiche l'avancement d'une liste de tâches."
    reponse: vrai
    explication: "`- [ ]` crée une case vide."
    phrase: "`- [ ]` crée une case vide."
---

## Définition

Une **tasklist** est une liste de **cases à cocher** en Markdown, dans un ticket ou une pull request.

## Analogie

La liste de courses que l'on coche au fil des rayons.

## En pratique

```bash
echo "- [ ] écrire les tests" >> corps.md
gh issue create --body-file corps.md
```

## Pièges courants

- Cocher une case sans que le travail soit fait.
- Mettre des dizaines de cases dans un seul ticket.

## À retenir

- `- [ ]` crée une case vide.
- `- [x]` la coche.
