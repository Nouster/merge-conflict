---
mot: "KEYWORD"
titre: "Mot-clé de fermeture"
niveau: 2
voir_aussi: [DRAFT, TASKLIST]
docs:
  - titre: "Documentation GitHub – Mot-clé de fermeture"
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue
defis:
  - affirmation: "Le ticket se ferme dès l'ouverture de la demande."
    reponse: faux
    explication: "Il se ferme à la fusion."
    phrase: "Attendre la fermeture alors que la cible n'est pas la branche par défaut."
  - affirmation: "Plusieurs mots anglais conviennent : close, fix, resolve."
    reponse: vrai
    explication: "Le ticket se ferme à la fusion."
    phrase: "Le ticket se ferme à la fusion."
---

## Définition

Un **mot-clé** comme `fixes` ou `closes`, suivi d'un numéro, **ferme le ticket** à la fusion.

## Analogie

Une étiquette sur un colis qui déclenche une action à la livraison.

## En pratique

```bash
gh pr create --body "Fixes #12"
```

## Pièges courants

- Attendre la fermeture alors que la cible n'est pas la branche par défaut.
- Écrire le numéro sans mot-clé.

## À retenir

- Le ticket se ferme à la fusion.
- La fermeture vaut sur la branche par défaut.
