---
mot: PAGEABLE
titre: "Pageable"
niveau: 3
voir_aussi: ["DERIVED", "AUDIT"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "PageRequest.of(0, 20) demande la première page de 20 éléments."
    reponse: vrai
    explication: "Le numéro de page commence à zéro."
    phrase: "Numéro de page à partir de zéro"
  - affirmation: "Le numéro de page commence à 1 en Spring Data."
    reponse: faux
    explication: "Il commence à 0."
    phrase: "Commencer à la page 1 : la première page porte le numéro 0."
---

## Définition

Objet Spring Data qui décrit la **page demandée** : numéro, taille et tri.

## Analogie

Comme dire au libraire « donne-moi la page 3, 20 lignes par page ».

## En Java

```java
void demo(UserRepository repo) {
    Pageable page = PageRequest.of(0, 20, Sort.by("nom"));
    Page<User> premiere = repo.findAll(page);
}
```

## Pièges courants

- Le confondre avec `Page` : `Pageable` est la demande, `Page` le résultat.
- Commencer à la page 1 : la première page porte le numéro 0.

## À retenir

- Numéro de page à partir de zéro
- Page contient le contenu et le total
