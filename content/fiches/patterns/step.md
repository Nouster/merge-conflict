---
mot: "STEP"
titre: "Étape"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Template Method"
    url: https://refactoring.guru/fr/design-patterns/template-method
defis:
  - affirmation: "Une étape peut avoir un comportement par défaut."
    reponse: vrai
    explication: "La sous-classe n'est pas obligée de la redéfinir."
    phrase: "La classe mère garde l'ordre."
  - affirmation: "Chaque sous-classe réécrit tout l'algorithme."
    reponse: faux
    explication: "Elle ne redéfinit que des étapes."
    phrase: "Laisser les sous-classes changer l'ordre des étapes."
---

## Définition

Une **étape** (step) est une partie d'un algorithme. Le **patron de méthode** fixe leur ordre et laisse les sous-classes les définir.

## Analogie

Les étapes d'un montage de meuble : même ordre, pièces différentes.

## En Java

```java
abstract class Report {
    void build() { header(); body(); }   // l'ordre est fixé ici
    void header() { }
    abstract void body();               // étape à remplir
}
```

## Pièges courants

- Laisser les sous-classes changer l'ordre des étapes.
- Créer trop d'étapes obligatoires.

## À retenir

- La classe mère garde l'ordre.
- La sous-classe remplit les étapes.
