---
mot: "HUB"
titre: "Hub"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un hub réduit le nombre de connexions directes."
    reponse: vrai
    explication: "N liens au lieu de N²."
    phrase: "Simplifie le câblage."
  - affirmation: "Un hub supprime tout risque de panne."
    reponse: faux
    explication: "Il en concentre."
    phrase: "Y mettre de la logique métier."
---

## Définition

Un **hub** est un **point central** reliant plusieurs parties.

## Analogie

La gare centrale.

## En Java

```java
class Hub { java.util.List<java.util.function.Consumer<String>> out = new java.util.ArrayList<>(); void send(String m) { out.forEach(o -> o.accept(m)); } }
```

## Pièges courants

- Y mettre de la logique métier.
- Point unique sans redondance.

## À retenir

- Simplifie le câblage.
- Surveiller.
