---
mot: REDUCE
titre: "reduce"
niveau: 3
voir_aussi: ["IMPORTS", "CONVERT"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "reduce(0, Integer::sum) additionne les éléments d'un flux."
    reponse: vrai
    explication: "La valeur initiale 0 sert de point de départ."
    phrase: "Plusieurs éléments vers un seul"
  - affirmation: "reduce renvoie toujours une liste de même taille."
    reponse: faux
    explication: "Il réduit à une seule valeur."
    phrase: "En attendre une liste : `reduce` produit une seule valeur."
---

## Définition

Opération qui **combine tous les éléments** d'une collection en **une seule valeur**.

## Analogie

Comme additionner toutes les notes d'un devoir pour obtenir une seule moyenne.

## En Java

```java
void demo(List<Integer> notes) {
    int total = notes.stream().reduce(0, Integer::sum); // une seule valeur
}
```

## Pièges courants

- En attendre une liste : `reduce` produit une seule valeur.
- Se tromper de valeur de départ : `0` pour une somme, `1` pour un produit.

## À retenir

- Plusieurs éléments vers un seul
- Valeur initiale en premier argument
