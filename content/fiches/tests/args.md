---
mot: ARGS
titre: "Args (arguments du programme)"
niveau: 1
voir_aussi: [ARG, CLI, INPUT]
docs:
  - titre: "Java – Tutoriel : arguments de ligne de commande"
    url: https://docs.oracle.com/javase/tutorial/essential/environment/cmdLineArgs.html
defis:
  - affirmation: "Vérifier sa longueur avant d'y accéder."
    reponse: vrai
    explication: "Sinon une exception survient quand le tableau est vide."
    phrase: "Vérifier sa longueur avant d'y accéder."
  - affirmation: "En Java, un nombre passé à `main` arrive sous forme d'entier."
    reponse: faux
    explication: "Il arrive sous forme de chaîne."
    phrase: "Croire que les nombres arrivent comme des nombres : ce sont des chaînes."
---

## Définition

`args` est le **tableau des arguments** transmis à la méthode `main` au lancement. Il permet de changer le comportement du programme sans modifier le code.

## Analogie

La commande passée au comptoir : le cuisinier est le même, le plat change.

## En Java

```java
class Salut {
  public static void main(String[] args) {
    // args contient les mots tapés après le nom du programme
    String nom = args.length > 0 ? args[0] : "toi";
    System.out.println("Salut " + nom);
  }
}
```

## Pièges courants

- Lire `args[0]` sans vérifier que le tableau n'est pas vide.
- Croire que les nombres arrivent comme des nombres : ce sont des chaînes.

## À retenir

- `args` est un tableau de `String`.
- Vérifier sa longueur avant d'y accéder.
