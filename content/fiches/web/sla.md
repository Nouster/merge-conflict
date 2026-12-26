---
mot: SLA
titre: Accord de niveau de service
niveau: 2
voir_aussi: [SUPPORT, QUOTA]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - reponse: vrai
    affirmation: "Un SLA fixe une disponibilité minimale promise, souvent en pourcentage."
    explication: "Il engage le fournisseur sur un niveau de service mesuré."
    phrase: "Un SLA fixe une disponibilité minimale promise, souvent en pourcentage."
  - reponse: faux
    affirmation: "Un SLA de 99,9 % garantit que chaque requête réussit."
    explication: "Le SLA mesure la disponibilité globale, pas le succès de chaque requête."
    phrase: "Un SLA de 99,9 % ne garantit pas que chaque requête réussisse."
---

## Définition

Un **SLA** est un engagement contractuel qui fixe le niveau de service minimal promis, souvent exprimé par la disponibilité. En cas de non-respect, il prévoit en général une compensation.

## Analogie

C'est la garantie de ponctualité d'un transporteur : au-delà du retard promis, il rembourse le billet.

## En pratique

```json
{
  "disponibilite": "99.9 %",
  "compensation": "credit de service"
}
```

## Pièges courants

- Un SLA de 99,9 % ne garantit pas que chaque requête réussisse.
- Le SLA ne couvre que ce que le contrat décrit : une panne hors périmètre n'est pas compensée.

## À retenir

- Un SLA fixe une disponibilité minimale promise, souvent en pourcentage.
- 99,9 % de disponibilité laisse environ 8 h 45 d'indisponibilité par an.
