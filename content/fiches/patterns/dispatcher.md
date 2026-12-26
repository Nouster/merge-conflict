---
mot: "DISPATCHER"
titre: "Aiguilleur"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "`DispatcherServlet` est le contrôleur frontal de Spring MVC."
    reponse: vrai
    explication: "Il route."
    phrase: "Un point d'entrée."
  - affirmation: "L'aiguilleur exécute toute la logique métier."
    reponse: faux
    explication: "Il délègue."
    phrase: "Y mettre la logique métier."
---

## Définition

Un **aiguilleur** **envoie chaque demande** au bon traitement.

## Analogie

Le standard téléphonique.

## En Java

```java
class Dispatcher {
    java.util.Map<String, Runnable> handlers = new java.util.HashMap<>();
    void dispatch(String key) { handlers.getOrDefault(key, () -> { }).run(); }
}
```

## Pièges courants

- Y mettre la logique métier.
- Oublier le cas inconnu.

## À retenir

- Un point d'entrée.
- Il route.
