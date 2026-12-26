---
mot: "ENVY"
titre: "Feature envy"
niveau: 1
voir_aussi: ["SPAGHETTI", "RENAME", "PREMATURE"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Déplacer la méthode vers les données est le remède habituel."
    reponse: vrai
    explication: "Le couplage diminue."
    phrase: "Le calcul va là où sont les données."
  - affirmation: "La feature envy désigne une classe trop petite."
    reponse: faux
    explication: "Elle désigne une méthode attirée par les données d'autrui."
    phrase: "Laisser le calcul loin des données et multiplier les getters."
---

## Définition

La **feature envy** : une méthode qui utilise **surtout les données d'une autre classe**. Elle est sans doute au mauvais endroit.

## Analogie

Un voisin qui passe ses journées dans votre cuisine avec vos casseroles.

## En Java

```java
record Item(int price, int quantity) {
    int total() { return price * quantity; }   // calcul rangé près des données
}
```

## Pièges courants

- Laisser le calcul loin des données et multiplier les getters.
- Déplacer aveuglément une méthode qui coordonne plusieurs objets.

## À retenir

- Le calcul va là où sont les données.
- Une rafale de getters est un indice.
