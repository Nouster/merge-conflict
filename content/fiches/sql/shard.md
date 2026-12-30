---
mot: SHARD
titre: Shard
niveau: 3
voir_aussi: [ROUTER, HOTSPOT]
docs:
  - titre: Documentation MongoDB – Sharding
    url: https://www.mongodb.com/docs/manual/sharding/
defis:
  - affirmation: "Une clé de shard qui ne prend que quelques valeurs répartit bien la charge."
    reponse: faux
    explication: "Peu de valeurs concentrent les écritures sur un seul shard : c'est un hotspot."
    phrase: "Choisir une clé peu variée (un pays, un statut) : tous les écrits vont sur le même shard (hotspot)."
  - affirmation: "Un shard est une partie d'une base répartie sur plusieurs serveurs."
    reponse: vrai
    explication: "La clé de shard décide quel serveur reçoit chaque document."
    phrase: "Sharding = répartir sur plusieurs serveurs."
---

## Définition

Un **shard** est une partie d'une base **répartie sur plusieurs serveurs**. La **clé de shard** décide quel serveur reçoit chaque document.

## Analogie

Un grand magasin rangé par rayon : chacun va directement au rayon de ce qu'il cherche. Si l'on cherche tout, il faut visiter tous les rayons.

## En pratique

```javascript
sh.shardCollection("shop.cmd", { client_id: 1 })
```

## Pièges courants

- Choisir une clé peu variée (un pays, un statut) : tous les écrits vont sur le même shard (hotspot).
- Changer la clé de shard après coup : c'est coûteux, les données doivent être redistribuées.

## À retenir

- Sharding = répartir sur plusieurs serveurs.
- Une clé de shard bien répartie.
- Les requêtes qui contiennent la clé vont à un seul shard.
