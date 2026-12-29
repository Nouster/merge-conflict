---
mot: ILIKE
titre: ILIKE
niveau: 2
voir_aussi: []
docs:
- titre: Documentation ILIKE
  url: https://www.postgresql.org/docs/current/functions-matching.html
defis:
- affirmation: ILIKE trouve « ADA » avec le motif 'ada%'.
  reponse: vrai
  explication: Le joker % remplace plusieurs caractères.
  phrase: Le joker % remplace plusieurs caractères.
- affirmation: ILIKE fait partie du SQL standard et marche dans tous les SGBD.
  reponse: faux
  explication: C'est une extension de PostgreSQL.
  phrase: 'Croire qu''il est standard : c''est une extension de PostgreSQL.'
---

## Définition

Opérateur PostgreSQL qui **compare à un motif sans tenir compte de la casse**. Il simplifie les recherches saisies par des utilisateurs.

## Analogie

Chercher un nom dans un annuaire sans se soucier des majuscules.

## En pratique

```text
-- PostgreSQL
SELECT nom FROM client
WHERE nom ILIKE 'ada%';  -- Ada, ADA, ada
```

## Pièges courants

- Croire qu'il est standard : c'est une extension de PostgreSQL.
- Croire qu'un index B-tree ordinaire suffit : voir l'extension pg_trgm.

## À retenir

- Le joker % remplace plusieurs caractères.
- La casse est ignorée.
