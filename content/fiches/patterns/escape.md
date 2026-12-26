---
mot: "ESCAPE"
titre: "Analyse d'échappement"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un objet local peut être remplacé par ses champs."
    reponse: vrai
    explication: "Scalar replacement."
    phrase: "Optimisation du JIT."
  - affirmation: "Le JIT alloue toujours sur la pile tous les objets."
    reponse: faux
    explication: "Selon l'analyse."
    phrase: "Compter dessus pour la performance."
---

## Définition

L'**analyse d'échappement** cherche si un objet **sort de sa méthode**.

## Analogie

Vérifier qu'une note ne quitte pas la pièce.

## En Java

```java
class Sum { int f() { int[] p = {1, 2}; return p[0] + p[1]; } }   // p ne s'échappe pas
```

## Pièges courants

- Compter dessus pour la performance.
- Exposer des temporaires.

## À retenir

- Optimisation du JIT.
- Non garantie.
