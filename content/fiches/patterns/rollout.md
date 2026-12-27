---
mot: "ROLLOUT"
titre: "Déploiement progressif"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "`kubectl rollout undo` revient à la version précédente."
    reponse: vrai
    explication: "Rapide."
    phrase: "Surveiller."
  - affirmation: "Un rollout est irréversible."
    reponse: faux
    explication: "Il s'annule."
    phrase: "Basculer 100 % d'un coup."
---

## Définition

Un **rollout** **déploie progressivement** une version.

## Analogie

Ouvrir les portes une à une.

## En Java

```java
class Rollout { int percent; void next() { percent = Math.min(100, percent + 10); } }
```

## Pièges courants

- Basculer 100 % d'un coup.
- Sans retour arrière.

## À retenir

- Surveiller.
- Revenir.
