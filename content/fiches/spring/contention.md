---
mot: CONTENTION
titre: Contention
niveau: 3
voir_aussi: [DEADLOCK, POOL, ISOLATION]
docs:
  - titre: PostgreSQL – Explicit Locking
    url: https://www.postgresql.org/docs/current/explicit-locking.html
defis:
  - affirmation: "La contention disparaît en ajoutant plus de serveurs."
    reponse: faux
    explication: "Elle vient d'une ressource partagée : elle peut s'aggraver."
    phrase: "Un compteur unique mis à jour par tout le monde : tout le système fait la queue."
  - affirmation: "Plusieurs transactions qui visent la même ligne se font concurrence."
    reponse: vrai
    explication: "Elles s'attendent."
    phrase: "Une ressource, plusieurs demandeurs."
---

## Définition

La **contention** est la **concurrence pour une ressource partagée** (verrou, connexion, ligne) : plusieurs acteurs veulent la même chose, et attendent. Elle limite le débit bien avant le processeur.

## Analogie

Une seule caisse ouverte un samedi : la file grandit, même si les clients sont rapides.

## En pratique

```text
10 requêtes -> 1 verrou sur la ligne `compteur`
=> 9 attendent ; le débit ne monte plus
```

## Pièges courants

- Un compteur unique mis à jour par tout le monde : tout le système fait la queue.
- Ajouter des serveurs sans traiter la ressource partagée : le problème reste.

## À retenir

- Une ressource, plusieurs demandeurs.
- Réduire ce qui est partagé.
