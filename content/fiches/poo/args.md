---
mot: ARGS
titre: "Arguments de main"
niveau: 2
voir_aussi: [MAIN, ARRAY]
docs:
  - titre: "The Java Tutorials – About the Java Technology"
    url: https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html
defis:
  - affirmation: "Sans argument, `args` est un tableau vide."
    reponse: vrai
    explication: "La JVM le fournit toujours."
    phrase: "Un tableau de `String`."
  - affirmation: "`args[0]` contient le nom de la classe."
    reponse: faux
    explication: "Il contient le premier argument."
    phrase: "Lire `args[0]` sans vérifier la longueur."
---

## Définition

`args` est le **tableau des arguments** passés au programme sur la ligne de commande.

## Analogie

La liste des consignes données au départ.

## En Java

```java
class Salut {
  public static void main(String[] args) {
    if (args.length > 0) System.out.println(args[0]);
  }
}
```

## Pièges courants

- Lire `args[0]` sans vérifier la longueur.
- Attendre des nombres : ce sont des chaînes.

## À retenir

- Un tableau de `String`.
- Jamais `null`.
