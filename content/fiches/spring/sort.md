---
mot: SORT
titre: "Tri (Spring Data)"
niveau: 2
voir_aussi: ["DATE", "COMMIT"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Le critère de tri peut porter sur plusieurs champs."
    reponse: vrai
    explication: "On enchaîne plusieurs champs pour départager les égalités."
    phrase: "Sort.by décrit le critère de tri."
  - affirmation: "Le tri Spring Data se fait toujours en mémoire Java."
    reponse: faux
    explication: "Il est généralement traduit en clause ORDER BY."
    phrase: "Le tri est fait par la base, pas en mémoire Java."
---

## Définition

Critère qui **classe** les résultats par un ou plusieurs champs, en ordre **ascendant** ou **descendant**.

## Analogie

Comme ranger une liste de courses par rayon, puis par ordre alphabétique.

## En Java

```java
List<Produit> tries = repo.findAll(Sort.by("nom").ascending()); // classement par nom
```

## Pièges courants

- Le tri est fait par la base, pas en mémoire Java.
- Trier sur un champ non indexé peut ralentir la requête.

## À retenir

- Sort.by décrit le critère de tri.
- ascending et descending choisissent le sens.
