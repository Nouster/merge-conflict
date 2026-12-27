---
mot: DISPATCH
titre: "Déclenchement manuel"
niveau: 1
voir_aussi: [SYNTAX, ANCHOR, INDENT]
docs:
  - titre: "GitHub Docs – Déclenchement manuel"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
defis:
  - affirmation: "`workflow_dispatch` ajoute un lancement à la demande."
    reponse: vrai
    explication: "Des paramètres peuvent être saisis."
    phrase: "Lancement à la demande."
  - affirmation: "Le bouton apparaît même si le workflow n'est que sur une branche."
    reponse: faux
    explication: "Un lancement manuel ne remplace pas le déclenchement sur push."
    phrase: "Le bouton n'apparaît que si le fichier est sur la branche par défaut."
---

## Définition

**workflow_dispatch** permet de lancer un workflow à la demande. Des paramètres peuvent être saisis.

## Analogie

Un bouton « démarrer » sur une machine.

## En pratique

```yaml
on:
  workflow_dispatch:      # bouton « Run workflow »
    inputs:
      env:
        default: staging
```

## Pièges courants

- Le bouton n'apparaît que si le fichier est sur la branche par défaut.
- Un lancement manuel ne remplace pas le déclenchement sur push.

## À retenir

- Lancement à la demande.
- Avec des paramètres.
