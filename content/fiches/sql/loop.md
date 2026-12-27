---
mot: LOOP
titre: LOOP
niveau: 3
voir_aussi: [NESTED, NESTLOOP, JOIN]
docs:
  - titre: PostgreSQL – Utiliser EXPLAIN
    url: https://www.postgresql.org/docs/current/using-explain.html
defis:
  - affirmation: "Une Nested Loop est efficace si la table externe est petite et la table interne indexée."
    reponse: vrai
    explication: "Pour chaque ligne externe, une recherche indexée suffit."
    phrase: "Efficace si la table externe est petite et la table interne indexée."
  - affirmation: "Une Nested Loop lit les deux tables une seule fois, comme un hash join."
    reponse: faux
    explication: "La table interne est parcourue pour chaque ligne externe ; un hash join lit chaque table une fois."
    phrase: "Pour chaque ligne externe, la table interne est recherchée à nouveau."
---

## Définition

Une **boucle imbriquée** (Nested Loop) parcourt chaque ligne de la première table et cherche ses correspondances dans la seconde. Elle est efficace quand la première table est petite et que la seconde est indexée.

## Analogie

Un libraire qui cherche chaque livre d'une commande un par un dans le rayon : rapide si la commande est courte et le rayon classé.

## En pratique

```text
Nested Loop  (actual rows=5)
  -> Seq Scan on commande
  -> Index Scan on client
```

## Pièges courants

- Une Nested Loop sur une grande table externe est lente : la table interne est recherchée à chaque ligne.
- Le plan dépend des statistiques : des estimations fausses font choisir une boucle là où un autre plan serait meilleur.

## À retenir

- Pour chaque ligne externe, une recherche sur la table interne.
- Efficace si la table externe est petite et la table interne indexée.
- Le plan se lit avec `EXPLAIN ANALYZE`.
- Pour chaque ligne externe, la table interne est recherchée à nouveau.
