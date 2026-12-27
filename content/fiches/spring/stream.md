---
mot: STREAM
titre: "Stream (flux)"
niveau: 2
voir_aussi: ["LOCK", "UNIT"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un flux Java ne peut être parcouru qu'une seule fois."
    reponse: vrai
    explication: "Après une opération terminale, il est consommé."
    phrase: "Les opérations intermédiaires sont paresseuses."
  - affirmation: "Un flux stocke tous ses éléments dans une liste."
    reponse: faux
    explication: "Il les produit à la demande, sans les garder."
    phrase: "Un flux ne se réutilise pas après un parcours terminal."
---

## Définition

Séquence d'éléments produite **à la volée**, qu'on ne parcourt qu'**une seule fois**. L'API Java la transforme avec `filter` et `map`.

## Analogie

Comme un tapis roulant : les colis passent un par un, sans être tous stockés.

## En Java

```java
List<String> noms = produits.stream()
    .filter(p -> p.estActif()) // ne garde que les produits actifs
    .map(Produit::nom)
    .toList();
```

## Pièges courants

- Un flux ne se réutilise pas après un parcours terminal.
- Ce n'est pas une collection stockée en mémoire.

## À retenir

- Les opérations intermédiaires sont paresseuses.
- Une opération terminale déclenche le calcul.
