---
mot: "EDEN"
titre: "Eden"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La plupart des objets meurent jeunes, près de leur naissance."
    reponse: vrai
    explication: "Hypothèse générationnelle."
    phrase: "Allocation rapide."
  - affirmation: "Les objets naissent dans l'ancienne génération."
    reponse: faux
    explication: "En général non."
    phrase: "Croire que tout objet vit longtemps."
---

## Définition

**Eden** est la zone où **naissent les objets** dans la jeune génération.

## Analogie

La pépinière.

## En Java

```java
class Born { Object young() { return new Object(); } }
```

## Pièges courants

- Croire que tout objet vit longtemps.
- Régler sans mesurer.

## À retenir

- Allocation rapide.
- Collecte fréquente.
