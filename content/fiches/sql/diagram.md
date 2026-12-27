---
mot: DIAGRAM
titre: DIAGRAM
niveau: 3
voir_aussi: [ENTITY, MODEL, MERISE]
docs:
  - titre: Mermaid – Entity Relationship Diagrams
    url: https://mermaid.js.org/syntax/entityRelationshipDiagram.html
defis:
  - affirmation: "Dans `erDiagram`, `||--o{` relie un client à zéro ou plusieurs commandes."
    reponse: vrai
    explication: "`||` côté client : exactement un ; `o{` côté commande : zéro ou plusieurs."
    phrase: "`||` côté client : exactement un ; `o{` côté commande : zéro ou plusieurs."
  - affirmation: "Mermaid vérifie que la base de données existe avant de dessiner le diagramme."
    reponse: faux
    explication: "Mermaid dessine le texte qu'on lui donne, sans se connecter à aucune base."
    phrase: "Mermaid ne se connecte à aucune base : il dessine le texte donné."
---

## Définition

Un **diagramme** Mermaid (`erDiagram`) décrit des entités et leurs relations en texte, sans outil graphique. Le fichier se versionne dans Git et se rend en schéma.

## Analogie

Une recette écrite au stylo : le plat n'existe pas encore, mais chacun peut la lire, la corriger et la refaire.

## En pratique

```text
erDiagram
  CLIENT ||--o{ COMMANDE : passe
```

## Pièges courants

- Mermaid ne se connecte à aucune base : il dessine le texte donné, il ne vérifie pas le schéma réel.
- Le diagramme n'est pas la base : il doit être mis à jour quand les tables changent.

## À retenir

- `||` côté client : exactement un ; `o{` côté commande : zéro ou plusieurs.
- Un diagramme en texte se relit et se versionne.
- Mermaid rend le schéma, il ne le crée pas en base.
- Mermaid ne se connecte à aucune base : il dessine le texte donné.
