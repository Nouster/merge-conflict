---
mot: CONSISTENCY
titre: "Cohérence (consistency)"
niveau: 3
voir_aussi: [REPLICA, SHARD]
docs:
  - titre: "Qdrant – Consistency guarantees"
    url: https://qdrant.tech/documentation/scaling/consistency-guarantees/
  - titre: "Cassandra – Dynamo, cohérence réglable"
    url: https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo
defis:
  - affirmation: "Un niveau de cohérence fixe combien de copies doivent répondre."
    reponse: vrai
    explication: "C'est un réglage de la requête."
    phrase: "La cohérence décrit **à quel point les copies d'une donnée donnent la même réponse au même moment**, souvent réglable par requête."
  - affirmation: "Une donnée écrite est toujours visible aussitôt sur toutes les copies."
    reponse: faux
    explication: "La propagation peut tarder."
    phrase: "Lire juste après avoir écrit sans précaution : une copie peut être en retard, demandez un quorum en écriture et en lecture."
---

## Définition

La cohérence décrit **à quel point les copies d'une donnée donnent la même réponse au même moment**, souvent réglable par requête. La renforcer réduit les lectures périmées, au prix de la latence.

## Analogie

Des collègues avec chacun un agenda : avant de confirmer un rendez-vous, on en consulte la majorité.

## En pratique

```python
n = 3  # copies
ecriture, lecture = 2, 2  # quorum

# les deux groupes partagent au moins une copie
print(ecriture + lecture > n)  # True
print(1 + 1 > n)               # False : lecture périmée possible
```

## Pièges courants

- Lire juste après avoir écrit sans précaution : une copie peut être en retard, demandez un quorum en écriture et en lecture.
- Exiger toutes les copies partout : une seule panne bloque les requêtes, préférez la majorité.

## À retenir

- Un réglage entre fraîcheur, latence et disponibilité.
- Quorum : la majorité.
