---
mot: CHAR
titre: "Type char"
niveau: 1
voir_aussi: [STRING, INT]
docs:
  - titre: "The Java Tutorials – Primitive Data Types"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "Un `char` se note entre apostrophes."
    reponse: vrai
    explication: "Les guillemets sont réservés aux chaînes."
    phrase: "Un caractère, entre apostrophes."
  - affirmation: "`\"A\"` est un `char`."
    reponse: faux
    explication: "C'est une `String` d'un caractère."
    phrase: "Écrire `\"A\"` pour un `char` : les guillemets créent une `String`."
---

## Définition

`char` contient **un seul caractère**, écrit entre apostrophes. En mémoire, c'est un nombre sur 16 bits.

## Analogie

Une case de mot croisé : une seule lettre y tient.

## En Java

```java
class Exemple {
  void exemple() {
    char lettre = 'A';
    char suivante = (char) (lettre + 1); // 'B'
  }
}
```

## Pièges courants

- Écrire `"A"` pour un `char` : les guillemets créent une `String`.
- Croire que tout symbole tient dans un `char` : certains émojis en prennent deux.

## À retenir

- Un caractère, entre apostrophes.
- 16 bits en Java.
