---
mot: "BACKEND"
titre: "Backend"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Les vérifications de sécurité doivent exister côté serveur."
    reponse: vrai
    explication: "Le navigateur se contourne."
    phrase: "Les règles sensibles restent côté serveur."
  - affirmation: "Le backend désigne les écrans vus par l'utilisateur."
    reponse: faux
    explication: "Ceux-là sont le frontend."
    phrase: "Faire confiance aux contrôles faits dans le navigateur."
---

## Définition

Le **backend** est la **partie serveur** : API, règles métier, données.

## Analogie

La cuisine d'un restaurant, que le client ne voit pas.

## En Java

```java
class Api {
    String user(long id) { return "{\"id\":" + id + "}"; }   // répond au frontend
}
```

## Pièges courants

- Faire confiance aux contrôles faits dans le navigateur.
- Exposer les entités de la base telles quelles.

## À retenir

- Les règles sensibles restent côté serveur.
- Le frontend l'appelle par une API.
