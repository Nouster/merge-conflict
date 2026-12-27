---
mot: LATENCY
titre: Latence
niveau: 3
voir_aussi: [WAIT, OLTP, CACHE]
docs:
  - titre: Documentation PostgreSQL – Statistiques et supervision
    url: https://www.postgresql.org/docs/current/monitoring-stats.html
defis:
  - affirmation: "Une bonne moyenne de latence suffit à juger l'expérience de tous les utilisateurs."
    reponse: faux
    explication: "La moyenne cache les requêtes lentes rares ; le p99 les montre."
    phrase: "Se fier à la moyenne : 99 requêtes à 1 ms et une à 1 s font une moyenne de ~11 ms, qui ne montre pas l'attente réelle."
  - affirmation: "La latence se mesure en temps par requête, le débit en nombre de requêtes par seconde."
    reponse: vrai
    explication: "Ce sont deux mesures différentes : une base peut tenir un fort débit avec une latence élevée."
    phrase: "Latence = temps d'une requête ; débit = requêtes par seconde."
---

## Définition

La **latence** est le temps qu'une requête met à répondre. On la mesure en moyenne, mais surtout en **percentiles** (p95, p99) : les lenteurs rares se cachent dans la moyenne.

## Analogie

Le temps d'attente à la caisse : la moyenne peut sembler correcte, mais le client qui attend vingt minutes existe bel et bien.

## En pratique

```text
latence des requêtes (1 h)
moyenne : 2.1 ms
p50     : 1.8 ms
p99     : 40 ms   <- 1 % des requêtes sont plus lentes
```

## Pièges courants

- Se fier à la moyenne : 99 requêtes à 1 ms et une à 1 s font une moyenne de ~11 ms, qui ne montre pas l'attente réelle.
- Confondre latence et débit : une base peut tenir un fort débit avec une latence élevée.

## À retenir

- Mesurer le p95 et le p99, pas seulement la moyenne.
- Latence = temps d'une requête ; débit = requêtes par seconde.
- Comparer avant et après chaque changement.
