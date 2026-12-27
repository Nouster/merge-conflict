---
mot: "EXPLICIT"
titre: "Explicite"
niveau: 2
voir_aussi: ["POSTEL", "HOLLYWOOD", "TELL"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un paramètre de constructeur rend la dépendance visible."
    reponse: vrai
    explication: "Rien de caché."
    phrase: "Visible vaut mieux."
  - affirmation: "Un singleton global rend les dépendances explicites."
    reponse: faux
    explication: "Il les cache."
    phrase: "Aller chercher ses dépendances en douce."
---

## Définition

Une dépendance **explicite** **se voit** dans la signature.

## Analogie

Les ingrédients écrits sur l'emballage.

## En Java

```java
class Order {
    Order(java.time.Clock clock) { }   // besoin annoncé
}
```

## Pièges courants

- Aller chercher ses dépendances en douce.
- Compter sur un état global.

## À retenir

- Visible vaut mieux.
- Plus simple à tester.
