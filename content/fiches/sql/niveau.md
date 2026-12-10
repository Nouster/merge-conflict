---
mot: NIVEAU
titre: Niveau d'isolation
niveau: 3
voir_aussi: [ISOLATION, FANTOME, MVCC]
docs:
  - titre: Documentation PostgreSQL – Niveaux d'isolation
    url: https://www.postgresql.org/docs/current/transaction-iso.html
defis:
  - affirmation: "Le niveau le plus strict est toujours le meilleur choix."
    reponse: faux
    explication: "Il est le plus sûr mais fait attendre ou échouer plus de transactions."
    phrase: "Plus strict, c'est plus sûr mais plus lent."
  - affirmation: "La norme SQL définit quatre niveaux, de `READ UNCOMMITTED` à `SERIALIZABLE`."
    reponse: vrai
    explication: "Plus on monte, moins on voit les autres."
    phrase: "La norme définit quatre niveaux, de `READ UNCOMMITTED` à `SERIALIZABLE`."
---

## Définition

Un **niveau d'isolation** règle ce qu'une transaction **voit des autres** : `READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`. Plus il est strict, moins il y a d'anomalies, et plus il y a d'attente.

## Analogie

Les cloisons d'un open space : basses, on entend tout ; jusqu'au plafond, on est tranquille mais isolé.

## En pratique

```bash
# PostgreSQL : choisir le niveau d'une transaction
psql -d boutique -c "BEGIN ISOLATION LEVEL SERIALIZABLE; SELECT count(*) FROM commande; COMMIT;"
```

## Pièges courants

- Garder le niveau par défaut sans savoir lequel c'est : il change d'une base à l'autre.
- Monter au plus strict sans prévoir de relancer les transactions refusées.

## À retenir

- La norme définit quatre niveaux, de `READ UNCOMMITTED` à `SERIALIZABLE`.
- Plus strict, c'est plus sûr mais plus lent.
