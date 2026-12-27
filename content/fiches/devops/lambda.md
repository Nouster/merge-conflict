---
mot: LAMBDA
titre: "AWS Lambda"
niveau: 3
voir_aussi: [SPOF, RESILIENCE, STRESS]
docs:
  - titre: "docs.aws.amazon.com – AWS Lambda"
    url: https://docs.aws.amazon.com/lambda/latest/dg/welcome.html
defis:
  - affirmation: "Lambda facture à l'usage."
    reponse: vrai
    explication: "**Lambda** exécute une fonction à la demande sans serveur à gérer ; on paie à l'usage."
    phrase: "Fonction à la demande."
  - affirmation: "Une fonction Lambda peut tourner sans limite de durée."
    reponse: faux
    explication: "La durée d'exécution est limitée."
    phrase: "Sans serveur ne veut pas dire sans serveurs : ils sont gérés pour vous."
---

## Définition

**Lambda** exécute une fonction à la demande sans serveur à gérer ; on paie à l'usage.

## Analogie

Un taxi plutôt qu'une voiture à soi.

## En pratique

```javascript
export const handler = async (event) => ({ statusCode: 200, body: "ok" });
```

## Pièges courants

- Sans serveur ne veut pas dire sans serveurs : ils sont gérés pour vous.
- La durée d'exécution est limitée.

## À retenir

- Fonction à la demande.
- Sans état.
