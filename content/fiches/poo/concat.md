---
mot: CONCAT
titre: "Méthode concat"
niveau: 1
voir_aussi: [STRING]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`concat` renvoie une nouvelle chaîne."
    reponse: vrai
    explication: "`String` est immuable."
    phrase: "Les chaînes sont immuables."
  - affirmation: "`concat` modifie la chaîne appelante."
    reponse: faux
    explication: "L'original ne change jamais."
    phrase: "Appeler `concat` sans garder le résultat."
---

## Définition

`concat` **colle une chaîne à la suite d'une autre** et renvoie une nouvelle chaîne.

## Analogie

Mettre bout à bout deux rubans sans abîmer les originaux.

## En Java

```java
class Exemple {
  void exemple() {
    String a = "Ja";
    String b = a.concat("va"); // "Java", a reste "Ja"
  }
}
```

## Pièges courants

- Appeler `concat` sans garder le résultat.
- Concaténer dans une grande boucle au lieu d'utiliser `StringBuilder`.

## À retenir

- Les chaînes sont immuables.
- `+` fait aussi la concaténation.
