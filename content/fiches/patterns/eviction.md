---
mot: "EVICTION"
titre: "Éviction"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Éviction par capacité, expiration par âge."
    reponse: vrai
    explication: "Deux mécanismes."
    phrase: "LRU, LFU."
  - affirmation: "L'éviction supprime seulement le périmé."
    reponse: faux
    explication: "Elle vise la place."
    phrase: "La confondre avec l'expiration."
---

## Définition

L'**éviction** retire des entrées **quand la place manque**.

## Analogie

Vider un tiroir plein.

## En Java

```java
class Lru2 extends java.util.LinkedHashMap<String, String> { protected boolean removeEldestEntry(java.util.Map.Entry<String, String> e) { return size() > 100; } }
```

## Pièges courants

- La confondre avec l'expiration.
- Capacité non mesurée.

## À retenir

- LRU, LFU.
- Taux de succès.
