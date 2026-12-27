---
mot: HASH
titre: HASH
niveau: 3
voir_aussi: ["THETA", "NESTLOOP", "PLAN"]
docs:
  - titre: "Documentation PostgreSQL – Utiliser EXPLAIN"
    url: https://www.postgresql.org/docs/current/using-explain.html
defis:
  - affirmation: "Un `Hash Join` fonctionne aussi pour une condition `<`."
    reponse: faux
    explication: "Il ne marche que pour une égalité."
    phrase: "Un `Hash Join` ne marche que pour une égalité (`=`)."
  - affirmation: "`EXPLAIN` affiche le type de jointure choisi, comme `Hash Join`."
    reponse: vrai
    explication: "Lire le plan permet de voir la stratégie utilisée."
    phrase: "Visible dans `EXPLAIN`."
---

## Définition

Une **jointure par hachage** (`Hash Join`) construit une **table de hachage en mémoire** à partir de la petite table, puis parcourt la grande et cherche chaque clé. Elle ne marche que pour une **égalité** (`=`). Elle est visible dans `EXPLAIN`.

## Analogie

Un annuaire classé par initiale : on ouvre directement la bonne page au lieu de lire tout l'annuaire.

## En pratique

```text
Hash Join
  Hash Cond: (a.id = b.a_id)
  ->  Seq Scan on commande a
  ->  Hash
        ->  Seq Scan on client b
```

## Pièges courants

- Penser que c'est toujours la jointure la plus rapide : sur de petites tables, la base en choisit parfois une autre.
- Vouloir un `Hash Join` pour une condition `<` ou `>` : il faut une autre stratégie.

## À retenir

- Un `Hash Join` ne marche que pour une égalité (`=`).
- Visible dans `EXPLAIN`.
- `Hash Join` = égalité, table de hachage en mémoire.
- Visible dans le plan `EXPLAIN`.
