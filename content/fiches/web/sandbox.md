---
mot: SANDBOX
titre: Bac à sable
niveau: 2
voir_aussi: [PORTAIL, EXEMPLE, POSTMAN]
docs:
  - titre: Stripe – Mode test
    url: https://docs.stripe.com/test-mode
defis:
  - affirmation: "Une sandbox utilise les vraies données de production."
    reponse: faux
    explication: "Elle n'a que de fausses données."
    phrase: "Une sandbox n'a que de fausses données."
  - affirmation: "On y teste un paiement sans débiter personne."
    reponse: vrai
    explication: "Avec de fausses cartes."
    phrase: "On y teste un paiement sans débiter personne."
---

## Définition

Une **sandbox** (bac à sable) est un environnement d'**essai** d'une API, séparé de la production : fausses données, faux paiements, clés de test. On y développe et on y teste sans risque.

## Analogie

Un simulateur de vol : on peut se tromper, personne ne tombe.

## En pratique

```bash
# Même API, autre adresse et clé de test
curl https://sandbox.api.exemple.fr/paiements \
  -H "Authorization: Bearer cle_de_test"
```

## Pièges courants

- Tester avec la clé de production « juste une fois ».
- Croire qu'un code qui marche en sandbox marchera forcément en production.

## À retenir

- Une sandbox n'a que de fausses données.
- On y teste un paiement sans débiter personne.
