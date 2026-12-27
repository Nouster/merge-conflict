---
mot: FAKE
titre: "Fake"
niveau: 2
voir_aussi: ["MAP", "CRITERIA"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Un fake implémente une version fonctionnelle mais simplifiée de la dépendance."
    reponse: vrai
    explication: "Par exemple, un dépôt qui stocke les objets en mémoire."
    phrase: "Un fake a une vraie logique, mais simplifiée."
  - affirmation: "Un fake est une simple réponse fixe sans logique."
    reponse: faux
    explication: "C'est un stub ; le fake a un comportement réel."
    phrase: "Un fake n'est pas une base de production : il ne persiste rien."
---

## Définition

Double de test qui **fonctionne réellement**, mais de façon simplifiée, par exemple un dépôt stocké en mémoire.

## Analogie

Comme un simulateur de vol : il se comporte presque comme l'avion, sans quitter le sol.

## En Java

```java
public class DepotFake implements DepotProduit {
    private final Map<Long, Produit> produits = new HashMap<>();
}
```

## Pièges courants

- Un fake n'est pas une base de production : il ne persiste rien.
- Il faut maintenir son comportement aligné sur le vrai composant.

## À retenir

- Un fake a une vraie logique, mais simplifiée.
- Un stub, lui, renvoie seulement des réponses fixes.
