---
mot: STRING
titre: "String"
niveau: 3
voir_aussi: ["CONVERT", "MAPPER"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Une String ne change jamais : toute modification crée un nouvel objet."
    reponse: vrai
    explication: "C'est l'immutabilité de String."
    phrase: "Immuable : nouvel objet à chaque modification"
  - affirmation: "Un appel à toUpperCase modifie la chaîne d'origine."
    reponse: faux
    explication: "Il renvoie une nouvelle chaîne."
    phrase: "Croire qu'on la modifie : chaque méthode renvoie un nouveau texte."
---

## Définition

Type Java pour une **chaîne de caractères**, **immuable**.

## Analogie

Comme une étiquette imprimée : pour la changer, on en imprime une nouvelle.

## En Java

```java
void demo() {
    String nom = "Ada";
    nom = nom.toUpperCase(); // crée un nouvel objet
}
```

## Pièges courants

- Croire qu'on la modifie : chaque méthode renvoie un nouveau texte.
- Comparer avec `==` : il faut `equals` pour comparer le contenu.

## À retenir

- Immuable : nouvel objet à chaque modification
- Comparer avec equals()
