---
mot: PAGE
titre: "Page (Spring Data)"
niveau: 2
voir_aussi: ["SIZE", "MODEL"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "La première page de Spring Data porte le numéro 0."
    reponse: vrai
    explication: "La numérotation des pages commence à zéro."
    phrase: "PageRequest.of(numéro, taille) décrit la demande."
  - affirmation: "La première page porte le numéro 1."
    reponse: faux
    explication: "Spring Data compte à partir de zéro."
    phrase: "La numérotation commence à 0, pas à 1."
---

## Définition

Tranche de résultats renvoyée par Spring Data, avec **numéro**, **taille** et **total** disponible.

## Analogie

Comme une page d'un catalogue : on en tourne une à la fois, pas tout le livre.

## En Java

```java
Page<Produit> page = repository.findAll(PageRequest.of(0, 20)); // première page
```

## Pièges courants

- La numérotation commence à 0, pas à 1.
- Demander une page très grande annule l'intérêt de la pagination.

## À retenir

- PageRequest.of(numéro, taille) décrit la demande.
- getTotalElements() donne le nombre total d'éléments.
