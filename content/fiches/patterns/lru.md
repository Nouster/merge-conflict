---
mot: "LRU"
titre: "LRU"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "LRU regarde le dernier accès et non la date d'insertion."
    reponse: vrai
    explication: "Lire rafraîchit."
    phrase: "Récence d'usage."
  - affirmation: "LRU évince toujours la première entrée insérée."
    reponse: faux
    explication: "C'est FIFO."
    phrase: "Croire qu'il retire la plus ancienne insertion."
---

## Définition

Un cache **LRU** évince l'entrée **utilisée le moins récemment**.

## Analogie

Le livre qu'on n'a pas rouvert depuis longtemps part au grenier.

## En Java

```java
class Lru<K, V> extends java.util.LinkedHashMap<K, V> {
    Lru() { super(16, .75f, true); }   // ordre d'accès
    protected boolean removeEldestEntry(java.util.Map.Entry<K, V> e) { return size() > 3; }
}
```

## Pièges courants

- Croire qu'il retire la plus ancienne insertion.
- Choisir une taille au hasard.

## À retenir

- Récence d'usage.
- `LinkedHashMap` le permet.
