---
mot: "STAMPEDE"
titre: "Ruée sur le cache"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un calcul unique par clé évite la ruée."
    reponse: vrai
    explication: "`computeIfAbsent`."
    phrase: "Un seul recalcul."
  - affirmation: "Plus de cache signifie plus de ruées."
    reponse: faux
    explication: "La cause est l'expiration."
    phrase: "Expirer tout en même temps."
---

## Définition

La **ruée** : **tous recalculent** une entrée expirée en même temps.

## Analogie

Des clients qui se jettent à l'ouverture.

## En Java

```java
class Guard { final java.util.concurrent.ConcurrentHashMap<String, String> c = new java.util.concurrent.ConcurrentHashMap<>(); String get(String k) { return c.computeIfAbsent(k, x -> "v"); } }   // un seul calcul
```

## Pièges courants

- Expirer tout en même temps.
- Pas de verrou.

## À retenir

- Un seul recalcul.
- TTL aléatoires.
