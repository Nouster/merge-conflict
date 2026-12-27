---
mot: "LAYERING"
titre: "Découpage en couches"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un test d'architecture peut vérifier le sens des dépendances."
    reponse: vrai
    explication: "Automatiquement."
    phrase: "Sens unique."
  - affirmation: "Les couches se vérifient à la main seulement."
    reponse: faux
    explication: "ArchUnit le fait."
    phrase: "Importer vers le haut."
---

## Définition

Le **découpage en couches** impose un **sens aux dépendances**.

## Analogie

Les étages d'un immeuble.

## En Java

```java
interface Repo { }           // couche basse
class Service { Service(Repo r) { } }
```

## Pièges courants

- Importer vers le haut.
- Couches de pure forme.

## À retenir

- Sens unique.
- À tester.
