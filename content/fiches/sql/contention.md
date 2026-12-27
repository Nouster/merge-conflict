---
mot: CONTENTION
titre: CONTENTION
niveau: 3
voir_aussi: [LOCK, LATCH, BOTTLENECK]
docs:
  - titre: PostgreSQL – Verrouillage explicite
    url: https://www.postgresql.org/docs/current/explicit-locking.html
defis:
  - affirmation: "La contention fait attendre les transactions qui veulent la même ligne."
    reponse: vrai
    explication: "Plusieurs transactions se disputent la ligne ; les dernières attendent."
    phrase: "La contention fait attendre les transactions qui veulent la même ligne."
  - affirmation: "La contention est une erreur qui annule la transaction."
    reponse: faux
    explication: "C'est une attente, pas une erreur : elle ralentit mais n'annule rien."
    phrase: "Ce n'est pas une erreur : la transaction attend, puis continue."
---

## Définition

La **contention** apparaît quand plusieurs transactions veulent la même ressource (une ligne, une page, un compteur) en même temps. Elles se font attendre les unes les autres, ce qui ralentit l'application sans générer d'erreur.

## Analogie

Une seule caisse ouverte dans un supermarché : chaque client attend que le précédent ait fini de payer.

## En pratique

```text
-- Une session active qui attend sur un verrou de ligne
wait_event: transactionid (×200)
-- forte contention sur une ligne
```

## Pièges courants

- Ce n'est pas une erreur : la transaction attend, puis continue.
- Ajouter des index ne règle pas une contention : il faut raccourcir les transactions ou répartir les accès.

## À retenir

- La contention fait attendre les transactions concurrentes.
- Elle se voit dans les attentes (wait events), pas dans les messages d'erreur.
- Des transactions courtes réduisent la contention.
- La contention fait attendre les transactions qui veulent la même ligne.
