---
mot: SLA
titre: SLA (contrat de service)
niveau: 3
voir_aussi: [SLO, SLI, BUDGET]
docs:
  - titre: Google SRE Book – Service Level Objectives
    url: https://sre.google/sre-book/service-level-objectives/
defis:
  - affirmation: "Le SLA est plus strict que le SLO."
    reponse: faux
    explication: "Il est plus souple, pour garder une marge."
    phrase: "Le SLA est plus souple que le SLO, pour garder une marge."
  - affirmation: "Un SLA prévoit des pénalités s'il n'est pas tenu."
    reponse: vrai
    explication: "Souvent un avoir pour le client."
    phrase: "Un SLA prévoit des pénalités s'il n'est pas tenu."
---

## Définition

Un **SLA** (Service Level Agreement) est un **engagement contractuel** envers le client : par exemple 99,9 % de disponibilité par mois, avec des **pénalités** sinon. On le fixe moins strict que l'objectif interne.

## Analogie

La garantie écrite d'un artisan : s'il ne tient pas le délai, il rembourse une partie.

## En pratique

```json
{ "service": "boutique", "disponibilite_mensuelle": "99,9 %", "penalite": "10 % de la facture du mois" }
```

## Pièges courants

- Promettre au client exactement ce qu'on vise en interne : aucune marge.
- Signer un SLA sans savoir le mesurer.

## À retenir

- Le SLA est plus souple que le SLO, pour garder une marge.
- Un SLA prévoit des pénalités s'il n'est pas tenu.
