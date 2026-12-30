---
mot: ATTRIBUTE
titre: "Attribut"
niveau: 1
voir_aussi: ["PACKAGE", "SCRIPT"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "En XML, un attribut s'écrit sous la forme nom=\"valeur\" dans la balise."
    reponse: vrai
    explication: "C'est la syntaxe des attributs XML."
    phrase: "Un attribut porte une valeur nommée"
  - affirmation: "Un attribut XML peut contenir d'autres balises imbriquées."
    reponse: faux
    explication: "Un attribut ne contient qu'une valeur simple, pas une structure."
    phrase: "Confondre attribut et élément : l'attribut est une paire nom/valeur dans la balise."
---

## Définition

Paire **nom=valeur** qui décrit un élément XML ou HTML. En Java, une annotation peut aussi recevoir des attributs.

## Analogie

Comme les mentions au dos d'un colis : taille, couleur, poids.

## En Java

```java
@RequestMapping(path = "/chats") // path est un attribut
class ChatController {
}
```

## Pièges courants

- Confondre attribut et élément : l'attribut est une paire nom/valeur dans la balise.
- Y ranger une donnée à plusieurs niveaux : il faut alors un élément.

## À retenir

- Un attribut porte une valeur nommée
- En XML, la valeur est entre guillemets
