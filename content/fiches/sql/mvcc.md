---
mot: MVCC
titre: MVCC
niveau: 2
voir_aussi: []
docs:
- titre: www.postgresql.org
  url: https://www.postgresql.org/docs/current/mvcc-intro.html
defis:
- affirmation: Plusieurs versions.
  reponse: vrai
  explication: 'MVCC garde plusieurs versions des lignes : chaque transaction lit un instantané..'
  phrase: Plusieurs versions.
- affirmation: 'Bonne idée : laisser une transaction ouverte des heures.'
  reponse: faux
  explication: Les vieilles versions s'accumulent.
  phrase: 'Laisser une transaction ouverte des heures : les vieilles versions s''accumulent.'
---

## Définition

**MVCC** garde plusieurs versions des lignes : chaque transaction lit un instantané.

## Analogie

Chacun relit sa photocopie pendant qu'on prépare la nouvelle édition.

## En pratique

```text
SELECT xmin, xmax, * FROM comptes;  -- versions de ligne sous PostgreSQL
```

## Pièges courants

- Laisser une transaction ouverte des heures : les vieilles versions s'accumulent.
- Croire que tout conflit disparaît : deux écritures sur une ligne s'attendent.

## À retenir

- Plusieurs versions.
- Lire sans bloquer.
