---
mot: "SCATTER"
titre: "Dispersion"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La latence totale suit la branche la plus lente."
    reponse: vrai
    explication: "D'où les délais."
    phrase: "Délai par branche."
  - affirmation: "Plus de branches rend toujours plus rapide."
    reponse: faux
    explication: "Non."
    phrase: "Sans délai ni repli."
---

## Définition

**Scatter** : **envoyer la même demande** à plusieurs services.

## Analogie

Envoyer un sondage à tous.

## En Java

```java
class Scatter { java.util.List<Integer> ask(java.util.List<Integer> shards) { return shards.stream().map(s -> s * 2).toList(); } }
```

## Pièges courants

- Sans délai ni repli.
- Trop de fan-out.

## À retenir

- Délai par branche.
- Puis rassembler.
