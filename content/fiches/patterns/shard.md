---
mot: "SHARD"
titre: "Partition"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une mauvaise clé crée un shard surchargé."
    reponse: vrai
    explication: "Les autres dorment."
    phrase: "La clé est cruciale."
  - affirmation: "Un shard est une copie complète de la base."
    reponse: faux
    explication: "C'est une partie."
    phrase: "Choisir une clé déséquilibrée."
---

## Définition

Un **shard** est une **partie des données** sur son propre serveur.

## Analogie

Des tiroirs rangés dans plusieurs meubles.

## En Java

```java
class Shards {
    int of(long userId) { return (int) (userId % 4); }   // partition choisie
}
```

## Pièges courants

- Choisir une clé déséquilibrée.
- Faire des jointures entre shards partout.

## À retenir

- La clé est cruciale.
- Il répartit la charge.
