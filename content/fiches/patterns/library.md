---
mot: "LIBRARY"
titre: "Bibliothèque"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Avec une bibliothèque, c'est votre code qui mène le flux."
    reponse: vrai
    explication: "Il l'appelle."
    phrase: "Vous gardez la main."
  - affirmation: "Une bibliothèque appelle toujours votre code."
    reponse: faux
    explication: "C'est le framework qui le fait."
    phrase: "La confondre avec un framework."
---

## Définition

Une **bibliothèque** est du **code réutilisable que vous appelez**.

## Analogie

Une boîte à outils où l'on pioche.

## En Java

```java
class Uses {
    String join(java.util.List<String> p) { return String.join(",", p); }   // vous appelez
}
```

## Pièges courants

- La confondre avec un framework.
- Ajouter une dépendance pour trois lignes.

## À retenir

- Vous gardez la main.
- Elle évite de réécrire.
