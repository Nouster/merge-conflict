---
mot: "ADVICE"
titre: "Advice"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un `@Around` qui n'appelle pas la suite bloque la méthode."
    reponse: vrai
    explication: "Il faut `proceed`."
    phrase: "`@Around` entoure."
  - affirmation: "Un advice choisit les méthodes visées."
    reponse: faux
    explication: "C'est le pointcut."
    phrase: "Oublier `proceed`."
---

## Définition

En AOP, l'**advice** est le **code exécuté** au point de coupe.

## Analogie

La consigne à appliquer à l'entrée.

## En Java

```java
interface Around { Object around(Runnable proceed); }
```

## Pièges courants

- Oublier `proceed`.
- Y cacher du métier.

## À retenir

- `@Around` entoure.
- `@Before` précède.
