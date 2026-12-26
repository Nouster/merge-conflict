---
mot: "MODEL"
titre: "Modèle"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le modèle ne connaît pas la vue dans MVC classique."
    reponse: vrai
    explication: "Il la notifie."
    phrase: "Indépendant de la vue."
  - affirmation: "Le modèle dessine l'écran."
    reponse: faux
    explication: "La vue le fait."
    phrase: "Y mettre de l'affichage."
---

## Définition

Le **modèle** porte les **données et les règles métier**.

## Analogie

La maquette d'un bâtiment.

## En Java

```java
record Cart(int items) { boolean empty() { return items == 0; } }
```

## Pièges courants

- Y mettre de l'affichage.
- Modèle sans règles.

## À retenir

- Indépendant de la vue.
- Testable seul.
