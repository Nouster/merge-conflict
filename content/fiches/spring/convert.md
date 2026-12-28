---
mot: CONVERT
titre: "ConversionService"
niveau: 3
voir_aussi: ["STRING", "MEDIATYPE"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "convert renvoie une nouvelle valeur du type demandé."
    reponse: vrai
    explication: "La valeur d'origine n'est pas modifiée."
    phrase: "Type source vers type cible"
  - affirmation: "convert modifie la chaîne d'origine en place."
    reponse: faux
    explication: "Il renvoie une nouvelle valeur."
    phrase: "Croire que la valeur d'origine change : une nouvelle valeur est renvoyée."
---

## Définition

Service Spring qui **transforme une valeur** d'un type vers un autre, comme `String` vers `Integer`.

## Analogie

Comme un change de devises : la même valeur, exprimée dans une autre monnaie.

## En Java

```java
void demo(ConversionService cs) {
    Integer n = cs.convert("42", Integer.class);
}
```

## Pièges courants

- Croire que la valeur d'origine change : une nouvelle valeur est renvoyée.
- Écrire un convertisseur pour chaque type : Spring en fournit déjà beaucoup.

## À retenir

- Type source vers type cible
- Renvoie une nouvelle valeur
