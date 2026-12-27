---
mot: "LOADER"
titre: "Chargeur"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Deux classes identiques de chargeurs différents sont distinctes."
    reponse: vrai
    explication: "Types différents."
    phrase: "Hiérarchie."
  - affirmation: "Il n'existe qu'un chargeur en Java."
    reponse: faux
    explication: "Plusieurs."
    phrase: "Fuiter des chargeurs."
---

## Définition

Un **ClassLoader** **charge les classes** à la demande.

## Analogie

Le bibliothécaire qui va chercher les livres.

## En Java

```java
class Load { ClassLoader loader = Load.class.getClassLoader(); }
```

## Pièges courants

- Fuiter des chargeurs.
- Confondre classes de même nom.

## À retenir

- Hiérarchie.
- Délégation au parent.
