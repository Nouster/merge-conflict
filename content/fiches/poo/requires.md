---
mot: REQUIRES
titre: "requires"
niveau: 3
voir_aussi: [MODULE, EXPORTS]
docs:
  - titre: "The Java Tutorials – Class Members"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "Sans `requires`, un paquet d'un autre module n'est pas lisible."
    reponse: vrai
    explication: "C'est le contrôle des modules."
    phrase: "Une dépendance explicite."
  - affirmation: "`requires` remplace `import`."
    reponse: faux
    explication: "`import` reste nécessaire."
    phrase: "Oublier la directive et obtenir une erreur de compilation."
---

## Définition

`requires` **déclare qu'un module en utilise un autre**.

## Analogie

La liste de courses d'une recette.

## En pratique

```bash
echo "module app { requires java.sql; }" > module-info.java
```

## Pièges courants

- Oublier la directive et obtenir une erreur de compilation.
- Croire qu'elle importe des classes dans le code.

## À retenir

- Une dépendance explicite.
- `java.base` est implicite.
