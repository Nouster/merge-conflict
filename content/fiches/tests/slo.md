---
mot: SLO
titre: SLO (objectif de service)
niveau: 2
voir_aussi: [BUDGET, RATE, ERRORS, QUALITY]
docs:
  - titre: Google SRE – Service Level Objectives
    url: https://sre.google/sre-book/service-level-objectives/
defis:
  - affirmation: "La marge d'erreur est l'écart entre la cible et 100 %."
    reponse: vrai
    explication: "Elle autorise une part d'échecs."
    phrase: "La marge d'erreur est l'écart entre la cible et 100 %."
  - affirmation: "La cible interne et le contrat client sont la même chose."
    reponse: faux
    explication: "Le contrat engage, la cible guide."
    phrase: "Confondre la cible interne avec le contrat signé."
---

## Définition

Un SLO est **la cible chiffrée de fiabilité** qu'une équipe se fixe sur un indicateur mesuré. L'écart avec 100 % forme la marge d'erreur autorisée.

## Analogie

Le boulanger qui vise 99 jours sur 100 avec du pain prêt à 7 h.

## En pratique

```text
SLI  : part des requêtes réussies sur 30 jours
SLO  : 99,9 %          (cible interne)
SLA  : 99,5 %          (engagement envers le client)
Marge d'erreur : 0,1 %
```

## Pièges courants

- Viser 100 % et bloquer tout changement.
- Confondre la cible interne avec le contrat signé.

## À retenir

- La marge d'erreur est l'écart entre la cible et 100 %.
- Plus stricte, en général, que le contrat.
