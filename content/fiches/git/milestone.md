---
mot: MILESTONE
titre: Jalon
niveau: 2
voir_aussi: [LABEL, CHECKS, REVIEWER, TEMPLATE]
docs:
  - titre: GitHub – Jalons
    url: https://docs.github.com/fr/issues/using-labels-and-milestones-to-track-work/about-milestones
defis:
  - affirmation: "Un jalon est une branche Git."
    reponse: faux
    explication: "C'est un regroupement de tickets et de PR : il n'a rien à voir avec une branche."
    phrase: "Y mettre des tickets sans échéance : la barre n'a plus de sens."
  - affirmation: "Un jalon montre l'avancement : tickets fermés sur le total."
    reponse: vrai
    explication: "Utile pour savoir où en est une version."
    phrase: "Un jalon = une échéance."
---

## Définition

Un **jalon** (*milestone*) **regroupe des tickets et des PR** autour d'une échéance (« v1.2 », « sprint 14 »). GitHub affiche une **barre d'avancement** : combien de tickets sont fermés.

## Analogie

Une étape sur un itinéraire : on voit combien il en reste avant l'arrivée.

## En pratique

```bash
gh issue create --title "Corriger le panier" --milestone "v1.2"
gh issue list --milestone "v1.2" --state open
```

## Pièges courants

- Y mettre des tickets sans échéance : la barre n'a plus de sens.
- Ne jamais le fermer : une fois la version sortie, il encombre les listes.

## À retenir

- Un jalon = une échéance.
- Barre d'avancement.
