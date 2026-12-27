---
mot: ROUTER
titre: Routeur (mongos)
niveau: 3
voir_aussi: [SHARD, QUERY]
docs:
  - titre: Documentation MongoDB – mongos
    url: https://www.mongodb.com/docs/manual/reference/program/mongos/
defis:
  - affirmation: "Une application peut se connecter directement à un shard sans passer par le routeur."
    reponse: faux
    explication: "La répartition n'est plus assurée : c'est le routeur qui envoie chaque requête au bon shard."
    phrase: "Se connecter directement à un shard au lieu du routeur : la répartition n'est plus assurée."
  - affirmation: "Le routeur envoie chaque requête au shard concerné, en se basant sur la clé de shard quand c'est possible."
    reponse: vrai
    explication: "Une requête qui contient la clé ne touche qu'un shard."
    phrase: "Inclure la clé de shard dans les requêtes."
---

## Définition

Un **routeur** (`mongos` dans MongoDB) reçoit les requêtes des applications et les envoie au **bon shard**, en se basant sur la clé de shard quand c'est possible. L'application ne connaît pas la répartition.

## Analogie

Un standard téléphonique qui transfère vers le bon service. Un standard n'a pas de mémoire : si la question est vague, il doit interroger tous les services.

## En pratique

```text
application -> mongos (routeur) -> shard 1
                                -> shard 2
```

## Pièges courants

- Une requête sans clé de shard est diffusée à tous les shards : elle est plus lente.
- Se connecter directement à un shard au lieu du routeur : la répartition n'est plus assurée.

## À retenir

- Le routeur cache la répartition à l'application.
- Inclure la clé de shard dans les requêtes.
- mongos est le routeur MongoDB.
