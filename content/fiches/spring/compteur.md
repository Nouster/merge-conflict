---
mot: COMPTEUR
titre: Compteur
niveau: 3
voir_aussi: [MICROMETER, TAG, ACTUATOR]
docs:
  - titre: Micrometer – Counters
    url: https://docs.micrometer.io/micrometer/reference/concepts/counters.html
defis:
  - affirmation: "Un compteur peut diminuer quand le nombre d'éléments baisse."
    reponse: faux
    explication: "Il ne fait qu'augmenter ; une jauge monte et descend."
    phrase: "Utiliser un compteur pour une valeur qui baisse : choisir une jauge."
  - affirmation: "`http.server.requests` compte les requêtes depuis le démarrage."
    reponse: vrai
    explication: "Le nombre ne fait que croître."
    phrase: "Ne fait qu'augmenter."
---

## Définition

Un **compteur** est une **mesure qui ne fait qu'augmenter** : requêtes servies, erreurs, commandes passées. On regarde sa vitesse de croissance. Une valeur qui monte et descend (mémoire utilisée) est une jauge.

## Analogie

Le compteur kilométrique d'une voiture : il ne recule jamais.

## En Java

```java
Counter erreurs = registre.counter("erreurs", "type", "paiement");
erreurs.increment();                  // +1, jamais de retour en arrière
```

## Pièges courants

- Utiliser un compteur pour une valeur qui baisse : choisir une jauge.
- Lire sa valeur brute au lieu de sa variation : il faut un taux par minute.

## À retenir

- Ne fait qu'augmenter.
- Une jauge monte et descend.
