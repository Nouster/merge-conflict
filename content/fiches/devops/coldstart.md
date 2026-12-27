---
mot: COLDSTART
titre: "Démarrage à froid"
niveau: 3
voir_aussi: [RESILIENCE, STRESS, SCALABILITY]
docs:
  - titre: "docs.aws.amazon.com – Démarrage à froid"
    url: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
defis:
  - affirmation: "Un démarrage à froid ralentit la première requête."
    reponse: vrai
    explication: "Un **cold start** est le délai de la première exécution d'une fonction sans instance prête."
    phrase: "Première requête lente."
  - affirmation: "Un démarrage à froid signale une panne."
    reponse: faux
    explication: "Un paquet lourd allonge ce délai."
    phrase: "Ce n'est pas une panne : c'est le prix de l'absence d'instance chaude."
---

## Définition

Un **cold start** est le délai de la première exécution d'une fonction sans instance prête.

## Analogie

Le moteur qui tousse au premier tour de clé.

## En pratique

```javascript
const client = createClient();           // fait une seule fois
export const handler = async () => client.ping();
```

## Pièges courants

- Ce n'est pas une panne : c'est le prix de l'absence d'instance chaude.
- Un paquet lourd allonge ce délai.

## À retenir

- Première requête lente.
- Initialiser hors du handler.
