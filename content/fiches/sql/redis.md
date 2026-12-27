---
mot: REDIS
titre: REDIS
niveau: 2
voir_aussi: [NOSQL, SAUVEGARDE, SHARDING]
docs:
  - titre: Documentation Redis
    url: https://redis.io/docs/latest/
defis:
  - affirmation: "« Redis est une base relationnelle qui accepte les jointures. »"
    reponse: faux
    explication: "Redis stocke des paires clé-valeur, sans jointures."
    phrase: "Redis ne fait pas de jointures : il stocke des paires clé-valeur."
  - affirmation: "« Les données de Redis vivent en mémoire, ce qui les rend rapides. »"
    reponse: vrai
    explication: "C'est la raison de sa vitesse, avec le risque de perte à prendre en compte."
    phrase: "Les données de Redis vivent d'abord en mémoire, ce qui les rend très rapides."
---

## Définition

**Redis** est une base **clé-valeur** qui garde ses données en mémoire. Les données de Redis vivent d'abord en mémoire, ce qui les rend très rapides. On lit une donnée en donnant sa clé ; Redis sert souvent de **cache**, pour éviter de refaire une requête coûteuse.

## Analogie

Un post-it sur le bureau : on le lit en un geste, mais il peut s'envoler si on n'en garde pas de copie.

## En pratique

```text
SET panier:42 "3 articles"
GET panier:42
EXPIRE panier:42 3600
```

## Pièges courants

- Redis ne fait pas de jointures : il stocke des paires clé-valeur.
- Sans persistance activée, une coupure peut effacer des données : ne pas le prendre pour l'unique copie.

## À retenir

- Les données de Redis vivent d'abord en mémoire, ce qui les rend très rapides.
- Redis sert bien de cache ; la base relationnelle reste la source de vérité.
- Une clé peut expirer avec `EXPIRE`.
