---
mot: "OSR"
titre: "OSR"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une longue boucle peut être compilée en pleine exécution."
    reponse: vrai
    explication: "Avant de sortir."
    phrase: "Boucles longues."
  - affirmation: "Le JIT attend toujours la fin de la méthode."
    reponse: faux
    explication: "Non."
    phrase: "Mesurer une boucle unique."
---

## Définition

L'**OSR** remplace une méthode **pendant qu'elle tourne**.

## Analogie

Changer de monture en course.

## En Java

```java
class Loop2 { long sum(int n) { long s = 0; for (int i = 0; i < n; i++) s += i; return s; } }
```

## Pièges courants

- Mesurer une boucle unique.
- Confondre avec le démarrage.

## À retenir

- Boucles longues.
- JIT.
