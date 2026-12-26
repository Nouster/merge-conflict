---
mot: "VIEW"
titre: "Vue"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La même donnée peut avoir plusieurs vues."
    reponse: vrai
    explication: "Chacune l'affiche autrement."
    phrase: "La vue montre."
  - affirmation: "La vue contient les règles métier."
    reponse: faux
    explication: "Elles vont dans le modèle."
    phrase: "Y mettre des règles métier."
---

## Définition

La **vue** **affiche les données** ; dans MVC, elle ne décide rien.

## Analogie

L'écran d'un tableau de bord.

## En Java

```java
class View {
    void show(int score) { System.out.println("Score : " + score); }   // affiche seulement
}
```

## Pièges courants

- Y mettre des règles métier.
- La faire écrire en base.

## À retenir

- La vue montre.
- Le modèle décide.
