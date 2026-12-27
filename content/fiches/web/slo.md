---
mot: SLO
titre: "Objectif de niveau de service"
niveau: 3
voir_aussi: [SLI, METRICS]
docs:
  - titre: "Google SRE – Service Level Objectives"
    url: https://sre.google/sre-book/service-level-objectives/
defis:
  - affirmation: "Un SLO et un SLA désignent exactement le même engagement."
    reponse: faux
    explication: "Le SLO est une cible interne ; le SLA est un contrat avec le client."
    phrase: "Croire qu'un SLO est le même que le SLA : le SLO est interne, le SLA est contractuel."
  - affirmation: "Le budget d'erreur mesure la marge restante."
    reponse: vrai
    explication: "Quand il est épuisé, on ralentit les changements pour revenir dans la cible."
    phrase: "Le budget d'erreur mesure la marge restante."
---

## Définition

Un **SLO** (objectif de niveau de service) fixe une cible chiffrée sur un SLI, par exemple 99,9 % de requêtes réussies sur 30 jours. C'est un engagement interne, souvent plus strict que le contrat commercial.

## Analogie

Un objectif de temps de trajet fixé pour le bus, mesuré sur un mois, plus exigeant que la promesse faite aux voyageurs.

## En pratique

```text
Objectif : 99.9 % des requêtes réussies sur 30 jours
Budget d'erreur : 0.1 % des requêtes
```

## Pièges courants

- Croire qu'un SLO est le même que le SLA : le SLO est interne, le SLA est contractuel.
- Fixer un SLO sans budget d'erreur : on ne sait plus quand ralentir les changements.

## À retenir

- Un SLO est une cible chiffrée sur un SLI.
- Le budget d'erreur mesure la marge restante.
