---
mot: SHARD
titre: "Fragment de base"
niveau: 3
voir_aussi: [REPLICA, AFFINITY]
docs:
  - titre: "MDN – Glossaire : Database"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Database
defis:
  - affirmation: "Un shard garde une copie complète de toute la base."
    reponse: faux
    explication: "Un shard ne garde que sa part des lignes ; la copie intégrale relève de la réplication."
    phrase: "Croire qu'un shard contient une copie complète de la base : il ne garde que sa part des lignes."
  - affirmation: "La clé de répartition décide où chaque ligne vit."
    reponse: vrai
    explication: "Un choix de clé déséquilibré concentre le trafic sur un seul shard."
    phrase: "La clé de répartition décide où chaque ligne vit."
---

## Définition

Un **shard** est une part d'une base de données, répartie sur un serveur à part. Chaque ligne n'est stockée que dans un shard, choisi par une clé comme l'identifiant utilisateur.

## Analogie

Un classeur dont chaque tiroir est rangé dans un bureau différent : on sait où chercher grâce à la lettre du nom.

## En pratique

```javascript
function shardFor(userId) {
  return userId % 4;
}
console.log(shardFor(42)); // 2
```

## Pièges courants

- Croire qu'un shard contient une copie complète de la base : il ne garde que sa part des lignes.
- Choisir une clé qui concentre le trafic sur un seul shard : les autres restent vides.

## À retenir

- Un shard découpe les données, il ne les copie pas.
- La clé de répartition décide où chaque ligne vit.
