---
mot: "EXPORTS"
titre: "exports"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un package non exporté reste inaccessible même en `public`."
    reponse: vrai
    explication: "Modules."
    phrase: "API publique seule."
  - affirmation: "`public` suffit entre modules."
    reponse: faux
    explication: "Il faut exporter."
    phrase: "Exporter les packages internes."
---

## Définition

`exports` rend un **package visible** aux autres modules.

## Analogie

La vitrine d'un magasin.

## En Java

```java
class Mod { /* module shop { exports com.shop.api; } */ }
```

## Pièges courants

- Exporter les packages internes.
- Confondre avec `opens`.

## À retenir

- API publique seule.
- Le reste caché.
