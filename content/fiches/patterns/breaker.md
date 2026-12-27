---
mot: "BREAKER"
titre: "Disjoncteur"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "PRESENTER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Ouvert, il répond tout de suite par une erreur."
    reponse: vrai
    explication: "Sans appeler."
    phrase: "Fermé, ouvert, semi-ouvert."
  - affirmation: "Un disjoncteur ouvert multiplie les appels."
    reponse: faux
    explication: "Il les coupe."
    phrase: "Ne jamais le refermer."
---

## Définition

Un **disjoncteur** **coupe les appels** vers une dépendance en échec, puis réessaie plus tard.

## Analogie

Le disjoncteur électrique de la maison.

## En Java

```java
class Breaker {
    private int failures;
    boolean allow() { return failures < 5; }   // ouvert après 5 échecs
    void failed() { failures++; }
}
```

## Pièges courants

- Ne jamais le refermer.
- L'appliquer à des erreurs métier.

## À retenir

- Fermé, ouvert, semi-ouvert.
- Il protège l'appelant et l'appelé.
