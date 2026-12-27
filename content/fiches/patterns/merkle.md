---
mot: "MERKLE"
titre: "Arbre de Merkle"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Deux arbres identiques ont la même racine."
    reponse: vrai
    explication: "Comparaison rapide."
    phrase: "Comparer la racine."
  - affirmation: "La racine ne dépend pas des feuilles."
    reponse: faux
    explication: "Elle en dépend."
    phrase: "Utiliser un hash faible."
---

## Définition

Un **arbre de Merkle** résume des données par **condensats en cascade**.

## Analogie

Des sceaux emboîtés.

## En Java

```java
class Merkle { String node(String a, String b) { return Integer.toHexString((a + b).hashCode()); } }
```

## Pièges courants

- Utiliser un hash faible.
- Recalculer tout à chaque fois.

## À retenir

- Comparer la racine.
- Descendre où ça diffère.
