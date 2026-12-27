---
mot: "LET"
titre: "let"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`let` est limité à son bloc."
    reponse: vrai
    explication: "Pas à la fonction."
    phrase: "Portée de bloc."
  - affirmation: "Une variable `let` est visible dans tout le fichier."
    reponse: faux
    explication: "Elle reste dans le bloc."
    phrase: "Confondre avec `var` et sa portée de fonction."
---

## Définition

`let` déclare en JavaScript une **variable de bloc** réaffectable.

## Analogie

Une étiquette qu'on peut déplacer.

## En Java

```java
class Let {
    void demo() { var i = 0; i++; }   // équivalent Java : variable locale
}
```

## Pièges courants

- Confondre avec `var` et sa portée de fonction.
- Utiliser avant déclaration.

## À retenir

- Portée de bloc.
- Préférer `const` sinon.
