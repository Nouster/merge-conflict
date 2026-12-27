---
mot: "ARG"
titre: "Argument"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`args` contient les arguments de la ligne de commande."
    reponse: vrai
    explication: "Des chaînes."
    phrase: "Passé à l'appel."
  - affirmation: "Le paramètre est la valeur passée."
    reponse: faux
    explication: "C'est l'argument."
    phrase: "Confondre avec le paramètre."
---

## Définition

Un **argument** est la **valeur passée** à un appel.

## Analogie

Ce qu'on met dans la case du formulaire.

## En Java

```java
class Args {
    static void main(String[] args) { if (args.length > 0) System.out.println(args[0]); }   // arguments
}
```

## Pièges courants

- Confondre avec le paramètre.
- Ne pas vérifier la longueur.

## À retenir

- Passé à l'appel.
- `args` en `main`.
