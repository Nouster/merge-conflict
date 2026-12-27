---
mot: "LINEAR"
titre: "Linéarisable"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une lecture linéarisable voit la dernière écriture terminée."
    reponse: vrai
    explication: "Toujours."
    phrase: "Lecture à jour."
  - affirmation: "Elle permet des lectures périmées."
    reponse: faux
    explication: "Non."
    phrase: "La croire gratuite."
---

## Définition

La **linéarisabilité** : chaque opération paraît **instantanée** et ordonnée.

## Analogie

Un seul registre tenu à jour.

## En Java

```java
class Reg { private int v; synchronized int get() { return v; } synchronized void set(int x) { v = x; } }
```

## Pièges courants

- La croire gratuite.
- La confondre avec la sérialisabilité.

## À retenir

- Lecture à jour.
- Coût en latence.
