---
mot: "ASIDE"
titre: "Cache-aside"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une écriture doit invalider la clé concernée."
    reponse: vrai
    explication: "Sinon périmé."
    phrase: "À la demande."
  - affirmation: "Cache-aside se remplit tout seul depuis la base."
    reponse: faux
    explication: "C'est l'application."
    phrase: "Oublier d'invalider à l'écriture."
---

## Définition

**Cache-aside** : l'application **lit le cache puis la base**, et remplit le cache.

## Analogie

Regarder dans le frigo avant d'aller au magasin.

## En Java

```java
class CacheAside { java.util.Map<String, String> c = new java.util.HashMap<>(); String get(String k) { return c.computeIfAbsent(k, x -> "db:" + x); } }
```

## Pièges courants

- Oublier d'invalider à l'écriture.
- Cacher des erreurs.

## À retenir

- À la demande.
- Invalider.
