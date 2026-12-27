---
mot: "DEDUPE"
titre: "Dédoublonnage"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "`add` renvoie `false` pour un doublon."
    reponse: vrai
    explication: "On l'ignore."
    phrase: "Identifiant stable."
  - affirmation: "La file garantit toujours un seul envoi."
    reponse: faux
    explication: "Pas toujours."
    phrase: "Mémoire sans limite."
---

## Définition

La **déduplication** **écarte les doublons** d'une livraison répétée.

## Analogie

Cocher une liste.

## En Java

```java
class Dedupe { java.util.Set<String> seen = new java.util.HashSet<>(); boolean first(String id) { return seen.add(id); } }
```

## Pièges courants

- Mémoire sans limite.
- Identifiant instable.

## À retenir

- Identifiant stable.
- Purger.
