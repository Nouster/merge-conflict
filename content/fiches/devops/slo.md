---
mot: SLO
titre: SLO
niveau: 1
voir_aussi: []
docs:
- titre: sre.google
  url: https://sre.google/sre-book/service-level-objectives/
defis:
- affirmation: Objectif interne chiffré.
  reponse: vrai
  explication: Un SLO est l'objectif de fiabilité visé sur une période.
  phrase: Objectif interne chiffré.
- affirmation: 'Bonne idée : viser 100 %.'
  reponse: faux
  explication: Plus aucun changement n'est permis.
  phrase: 'Viser 100 % : plus aucun changement n''est permis.'
---

## Définition

Un **SLO** est l'objectif de fiabilité visé sur une période. L'écart autorisé forme le budget d'erreur.

## Analogie

Un objectif de ponctualité : 99 trains sur 100 à l'heure.

## En pratique

```text
SLO : 99,9 % de requêtes réussies sur 30 jours
```

## Pièges courants

- Viser 100 % : plus aucun changement n'est permis.
- Le confondre avec le SLA : ce dernier est un contrat avec le client.

## À retenir

- Objectif interne chiffré.
- Il donne un budget d'erreur.
