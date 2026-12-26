---
mot: "DONE"
titre: "Terminé"
niveau: 2
voir_aussi: [TASKLIST, ITERATION]
docs:
  - titre: "Documentation GitHub – Terminé"
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations
defis:
  - affirmation: "Un ticket en colonne Done est forcément déployé."
    reponse: faux
    explication: "Cela dépend de l'équipe."
    phrase: "Déclarer terminé un travail non livré."
  - affirmation: "La fermeture peut déplacer la carte."
    reponse: vrai
    explication: "Une automatisation peut y ranger les tickets fermés."
    phrase: "Une automatisation peut y ranger les tickets fermés."
---

## Définition

**Done** est la colonne des éléments **terminés** d'un tableau de projet.

## Analogie

Le tampon « réglé » sur un dossier.

## En pratique

```bash
gh issue close 12 --reason completed
```

## Pièges courants

- Déclarer terminé un travail non livré.
- Laisser la colonne grossir sans archiver.

## À retenir

- Une automatisation peut y ranger les tickets fermés.
- L'équipe définit ce que « terminé » veut dire.
