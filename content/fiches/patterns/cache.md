---
mot: "CACHE"
titre: "Cache"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "`computeIfAbsent` ne calcule que si la clé manque."
    reponse: vrai
    explication: "Sinon il rend la valeur gardée."
    phrase: "Un cache échange de la mémoire contre du temps."
  - affirmation: "Un cache est toujours à jour."
    reponse: faux
    explication: "Il faut l'invalider."
    phrase: "Ne jamais invalider et servir des données périmées."
---

## Définition

Un **cache** garde le **résultat d'un travail coûteux** pour le resservir.

## Analogie

La liste de courses gardée sur le frigo plutôt que refaite chaque jour.

## En Java

```java
class Squares {
    private final java.util.Map<Integer, Integer> cache = new java.util.HashMap<>();
    int square(int n) { return cache.computeIfAbsent(n, k -> k * k); }   // calculé une fois
}
```

## Pièges courants

- Ne jamais invalider et servir des données périmées.
- Laisser le cache grossir sans limite.

## À retenir

- Un cache échange de la mémoire contre du temps.
- Il faut savoir quand l'invalider.
