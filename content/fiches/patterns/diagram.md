---
mot: "DIAGRAM"
titre: "Diagramme"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Un diagramme de classes montre les relations entre types."
    reponse: vrai
    explication: "Héritage, composition…"
    phrase: "Un diagramme montre l'essentiel."
  - affirmation: "Un diagramme doit contenir tout le code."
    reponse: faux
    explication: "Il simplifie."
    phrase: "Dessiner chaque champ et getter."
---

## Définition

Un **diagramme** UML représente **classes ou échanges** par un dessin.

## Analogie

Le plan d'un métro : l'essentiel, pas chaque détail.

## En Java

```java
interface Vehicle { }
class Car implements Vehicle { }   // dessiné par une flèche en pointillés
```

## Pièges courants

- Dessiner chaque champ et getter.
- Ne jamais le mettre à jour.

## À retenir

- Un diagramme montre l'essentiel.
- Il aide à discuter.
