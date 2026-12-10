---
mot: ACTIF
titre: Actif à protéger
niveau: 3
voir_aussi: [RISQUE, IMPACT, ATTAQUANT]
docs:
  - titre: ANSSI – Méthode EBIOS Risk Manager
    url: https://cyber.gouv.fr/la-methode-ebios-risk-manager
defis:
  - affirmation: "Les actifs se limitent au matériel informatique."
    reponse: faux
    explication: "Données, réputation et savoir-faire comptent."
    phrase: "On liste les actifs avant de chercher les menaces."
  - affirmation: "On liste les actifs avant de chercher les menaces."
    reponse: vrai
    explication: "Sinon on ne sait pas quoi protéger."
    phrase: "Les actifs incluent données, clés et réputation."
---

## Définition

Un **actif** est ce qui a de la **valeur** et mérite protection : données clients, clés de chiffrement, code source, réputation, disponibilité du service. On les liste **en premier** : sans savoir ce qu'on protège, impossible de juger une menace ou un budget.

## Analogie

Faire l'inventaire de ce qu'il y a dans la maison avant de choisir l'alarme.

## En pratique

```yaml
actifs:
  - nom: base clients
    sensibilite: haute
  - nom: clés de signature des paiements
    sensibilite: critique
  - nom: page vitrine
    sensibilite: faible
```

## Pièges courants

- Ne lister que les serveurs et oublier les données et les clés.
- Protéger tout au même niveau.

## À retenir

- On liste les actifs avant de chercher les menaces.
- Les actifs incluent données, clés et réputation.
