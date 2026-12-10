---
mot: LEADTIME
titre: Lead time des changements
niveau: 2
voir_aussi: [DORA, FREQUENCE, PIPELINE]
docs:
  - titre: DORA – The four keys
    url: https://dora.dev/guides/dora-metrics-four-keys/
defis:
  - affirmation: "Le lead time se mesure du début de la réunion de cadrage à la prod."
    reponse: faux
    explication: "Pour DORA, du commit à la prod."
    phrase: "Pour DORA, il va du commit à la prod."
  - affirmation: "Des lots plus petits réduisent le lead time."
    reponse: vrai
    explication: "Moins d'attente, moins de revue."
    phrase: "Des lots plus petits réduisent le lead time."
---

## Définition

Le **lead time des changements** est le **temps entre un commit et sa mise en production**. Chez les meilleures équipes, il se compte en heures.

## Analogie

Le temps entre la commande d'une pizza et sa livraison à la porte.

## En pratique

```bash
# date du commit, puis date du tag de mise en prod
git log -1 --format=%ci a1b2c3d
git log -1 --format=%ci v1.4.0
```

## Pièges courants

- Ne mesurer que le temps de CI et oublier l'attente de revue.
- Le réduire en sautant les tests.

## À retenir

- Pour DORA, il va du commit à la prod.
- Des lots plus petits réduisent le lead time.
