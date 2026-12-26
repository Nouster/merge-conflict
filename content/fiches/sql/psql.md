---
mot: PSQL
titre: PSQL
niveau: 1
voir_aussi: [POSTGRES, SCRIPT, TERMINAL]
docs:
  - titre: Documentation PostgreSQL – psql
    url: https://www.postgresql.org/docs/current/app-psql.html
defis:
  - affirmation: "\\dt est une requête SQL valable dans toutes les bases."
    reponse: faux
    explication: "\\dt est une commande de psql, pas du SQL."
    phrase: "Les commandes à antislash sont propres à psql, pas au SQL."
  - affirmation: "psql lance les commandes précédées d'un antislash, comme \\q pour quitter."
    reponse: vrai
    explication: "Ces méta-commandes sont interprétées par la console psql."
    phrase: "psql lance les commandes précédées d'un antislash."
---

## Définition

**`psql`** est la console officielle de PostgreSQL, utilisée dans un terminal. Elle envoie du SQL à la base et propose des commandes internes, comme `\dt` pour lister les tables.

## Analogie

Le tableau de bord en ligne de commande d'un serveur : il accepte des ordres directs, et des raccourcis qui ne sont pas des ordres du serveur lui-même.

## En pratique

```text
psql -d boutique
boutique=# SELECT nom FROM client;
boutique=# \dt
boutique=# \q
```

## Pièges courants

- Taper `\dt` dans un client graphique : seul psql comprend ces commandes.
- Oublier le point-virgule final : psql attend la fin de la requête avant de l'exécuter.

## À retenir

- Les commandes à antislash sont propres à psql, pas au SQL.
- psql lance les commandes précédées d'un antislash.
- psql est la console officielle de PostgreSQL.
