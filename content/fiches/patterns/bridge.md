---
mot: "BRIDGE"
titre: "Bridge"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Deux hiérarchies liées par composition évitent l'explosion."
    reponse: vrai
    explication: "n + m au lieu de n × m."
    phrase: "Deux axes."
  - affirmation: "Bridge sert à rattraper une interface incompatible."
    reponse: faux
    explication: "C'est Adapter."
    phrase: "Le confondre avec Adapter."
---

## Définition

Le **Bridge** sépare **abstraction et implémentation** pour les faire varier séparément.

## Analogie

Télécommandes et appareils.

## En Java

```java
interface Renderer { void draw(); }
abstract class Shape3 { final Renderer r; Shape3(Renderer r) { this.r = r; } }
```

## Pièges courants

- Le confondre avec Adapter.
- Une seule dimension.

## À retenir

- Deux axes.
- Composition.
