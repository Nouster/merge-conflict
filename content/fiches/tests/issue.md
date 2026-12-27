---
mot: ISSUE
titre: Issue
niveau: 2
voir_aussi: [TRIAGE, DEFECT, LABEL]
docs:
  - titre: "GitHub Docs – Issues"
    url: https://docs.github.com/en/issues
defis:
  - affirmation: "Un test reproduisant le bug aide à prouver la correction."
    reponse: vrai
    explication: "Il échoue avant, réussit après."
    phrase: "Un test qui reproduit le bug prouve ensuite sa correction."
  - affirmation: "Mieux vaut réunir tous les bugs de la semaine dans une seule fiche."
    reponse: faux
    explication: "Une fiche par problème."
    phrase: "Une fiche par problème, avec ses étapes."
---

## Définition

Une **issue** est une fiche de suivi : bug, tâche ou idée, avec discussion et responsable. Pour un bug, elle donne les **étapes pour le reproduire**, le résultat attendu et le résultat obtenu.

## Analogie

Le ticket déposé au guichet : tout le monde sait ce qui reste à traiter.

## En pratique

```text
Titre : Le total ignore la remise

Étapes pour reproduire :
1. Ajouter un article à 100 euros
2. Saisir le code PROMO10

Attendu : 90 euros
Obtenu  : 100 euros      (l'écart devient un test qui échoue)
```

## Pièges courants

- Écrire « ça ne marche pas » sans étapes ni version.
- Regrouper plusieurs problèmes dans une seule fiche.

## À retenir

- Une fiche par problème, avec ses étapes.
- Un test qui reproduit le bug prouve ensuite sa correction.
