---
mot: "REST"
titre: "REST"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une API REST est sans état : chaque requête suffit."
    reponse: vrai
    explication: "Elle porte le contexte."
    phrase: "Des ressources."
  - affirmation: "REST impose le format XML."
    reponse: faux
    explication: "Le format est libre."
    phrase: "Mettre des verbes dans les URL."
---

## Définition

**REST** est un style d'API autour de **ressources** et des **verbes HTTP**.

## Analogie

Des dossiers qu'on consulte par leur numéro.

## En Java

```java
record Request(String method, String path) { }   // GET /orders/42
```

## Pièges courants

- Mettre des verbes dans les URL.
- Répondre 200 aux erreurs.

## À retenir

- Des ressources.
- Sans état côté serveur.
