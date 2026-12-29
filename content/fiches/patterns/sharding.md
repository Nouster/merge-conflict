---
mot: SHARDING
titre: Sharding
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Sharding
  url: https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding
defis:
- affirmation: Une clé bien répartie évite qu'un seul serveur reçoive presque tout le trafic.
  reponse: vrai
  explication: La clé de répartition est décisive.
  phrase: La clé de répartition est décisive.
- affirmation: N'importe quelle clé répartit la charge de façon égale.
  reponse: faux
  explication: Prendre une clé qui répartit uniformément la charge.
  phrase: 'Choisir une clé peu variée : prendre une clé qui répartit uniformément la charge.'
---

## Définition

Le sharding **répartit les données sur plusieurs serveurs selon une clé**, chacun n'en gardant qu'une partie. Il permet de dépasser les limites d'une seule machine.

## Analogie

Des guichets séparés par initiale du nom pour éviter une file unique.

## En Java

```java
class Demo {
    static int shard(long userId, int shards) {
        return Math.floorMod(Long.hashCode(userId), shards); // la clé choisit le serveur
    }
    public static void main(String[] args) {
        System.out.println(shard(42L, 4));
    }
}
```

## Pièges courants

- Choisir une clé peu variée : prendre une clé qui répartit uniformément la charge.
- Confondre avec la réplication : un shard contient une partie des données, une réplique une copie.

## À retenir

- La clé de répartition est décisive.
- Les requêtes entre shards coûtent cher.
