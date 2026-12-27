---
mot: VALUES
titre: "values"
niveau: 3
voir_aussi: [ENUM, ORDINAL]
docs:
  - titre: "The Java Tutorials – Class Members"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "`values` rend les constantes dans l'ordre d'écriture."
    reponse: vrai
    explication: "C'est garanti."
    phrase: "Dans l'ordre de déclaration."
  - affirmation: "`values` renvoie le même tableau."
    reponse: faux
    explication: "C'est une nouvelle copie."
    phrase: "L'appeler sans cesse dans une boucle chaude : copie à chaque fois."
---

## Définition

`values()` **renvoie le tableau des constantes** d'un `enum`.

## Analogie

La liste des options d'un menu.

## En Java

```java
enum Jour { LUNDI, MARDI }
class D { void f() { for (Jour j : Jour.values()) System.out.println(j); } }
```

## Pièges courants

- L'appeler sans cesse dans une boucle chaude : copie à chaque fois.
- Stocker l'ordinal plutôt que le nom.

## À retenir

- Dans l'ordre de déclaration.
- Une copie à chaque appel.
