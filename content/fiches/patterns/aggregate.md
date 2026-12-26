---
mot: "AGGREGATE"
titre: "Agrégat"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Les autres agrégats se référencent par identifiant."
    reponse: vrai
    explication: "Couplage faible."
    phrase: "Petit."
  - affirmation: "Un agrégat regroupe tout le domaine."
    reponse: faux
    explication: "Il est petit."
    phrase: "L'agrandir sans fin."
---

## Définition

Un **agrégat** est une **grappe d'objets cohérente**.

## Analogie

Une commande et ses lignes.

## En Java

```java
record Line(String sku) { }
record Order3(java.util.List<Line> lines) { }
```

## Pièges courants

- L'agrandir sans fin.
- Le référencer par objet partout.

## À retenir

- Petit.
- Références par id.
