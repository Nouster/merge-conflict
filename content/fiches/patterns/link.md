---
mot: "LINK"
titre: "Lien"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une liste chaînée relie ses éléments par des références."
    reponse: vrai
    explication: "Chacune vise la suivante."
    phrase: "Une référence relie deux objets."
  - affirmation: "Une référence copie tout l'objet visé."
    reponse: faux
    explication: "Elle le désigne."
    phrase: "Oublier de couper un lien et garder des objets en mémoire."
---

## Définition

Un **lien** est une **référence** d'un objet vers un autre.

## Analogie

Le maillon accroché au suivant.

## En Java

```java
class Item {
    Item next;   // lien vers le suivant
}
```

## Pièges courants

- Oublier de couper un lien et garder des objets en mémoire.
- Créer des cycles involontaires.

## À retenir

- Une référence relie deux objets.
- La liste chaînée en dépend.
