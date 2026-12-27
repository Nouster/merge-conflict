---
mot: "SKIP"
titre: "Sauter"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`skip` ignore les n premiers éléments."
    reponse: vrai
    explication: "Puis le flux continue."
    phrase: "`skip` puis `limit`."
  - affirmation: "`skip` trie les éléments."
    reponse: faux
    explication: "Il les saute."
    phrase: "Sauter des millions de lignes en base."
---

## Définition

`skip` **ignore les premiers éléments** d'un flux.

## Analogie

Sauter les premières pages.

## En Java

```java
class Page {
    java.util.List<Integer> from(int n) { return java.util.stream.Stream.of(1, 2, 3).skip(n).toList(); }
}
```

## Pièges courants

- Sauter des millions de lignes en base.
- Oublier l'ordre du flux.

## À retenir

- `skip` puis `limit`.
- Paresseux.
