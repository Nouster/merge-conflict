---
mot: "PRESENTER"
titre: "Présentateur"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une vue factice permet de tester le présentateur."
    reponse: vrai
    explication: "Il ne voit que l'interface."
    phrase: "La vue est passive."
  - affirmation: "La vue MVP contient la logique."
    reponse: faux
    explication: "Le présentateur l'a."
    phrase: "Y mettre du code d'interface."
---

## Définition

Dans **MVP**, le **présentateur** prend les données du modèle et **commande la vue**.

## Analogie

Le journaliste qui lit les nouvelles préparées.

## En Java

```java
interface View { void show(String s); }
class Presenter {
    void load(View view) { view.show("12 articles"); }   // pilote la vue
}
```

## Pièges courants

- Y mettre du code d'interface.
- Laisser la vue interroger la base.

## À retenir

- La vue est passive.
- Le présentateur se teste seul.
