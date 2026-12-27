---
mot: PAGE
titre: "Appel d'astreinte"
niveau: 3
voir_aussi: [TRIAGE, MTTR, CHAOS]
docs:
  - titre: "Google SRE – Appel d'astreinte"
    url: https://sre.google/sre-book/being-on-call/
defis:
  - affirmation: "Une page doit appeler une action immédiate."
    reponse: vrai
    explication: "Une **page** est une alerte urgente envoyée à la personne d'astreinte, qui doit agir."
    phrase: "Urgent et actionnable."
  - affirmation: "Chaque alerte doit réveiller quelqu'un."
    reponse: faux
    explication: "Sans procédure liée, la personne perd du temps."
    phrase: "Tout ne mérite pas de réveiller quelqu'un : sinon on ne répond plus."
---

## Définition

Une **page** est une alerte urgente envoyée à la personne d'astreinte, qui doit agir.

## Analogie

La sirène des pompiers.

## En pratique

```yaml
labels:
  severity: page
```

## Pièges courants

- Tout ne mérite pas de réveiller quelqu'un : sinon on ne répond plus.
- Sans procédure liée, la personne perd du temps.

## À retenir

- Urgent et actionnable.
- Le reste en ticket.
