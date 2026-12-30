---
mot: COMPILE
titre: "Compilation"
niveau: 1
voir_aussi: ["BUILD", "TARGET"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "La compilation Java produit des fichiers .class contenant du bytecode."
    reponse: vrai
    explication: "La JVM exécute ce bytecode."
    phrase: "La compilation produit du bytecode"
  - affirmation: "Le bytecode est directement compris par le processeur."
    reponse: faux
    explication: "Il est interprété par la JVM, pas par le processeur."
    phrase: "Prendre le bytecode pour du code machine : c'est la JVM qui l'exécute."
---

## Définition

Transformation du code Java en **bytecode** `.class`, exécutable par la JVM.

## Analogie

Comme traduire un livre dans une langue que le lecteur comprend.

## En pratique

```bash
javac Demo.java # produit Demo.class
```

## Pièges courants

- Croire que compiler exécute le programme : cela produit seulement des fichiers `.class`.
- Prendre le bytecode pour du code machine : c'est la JVM qui l'exécute.

## À retenir

- La compilation produit du bytecode
- javac est le compilateur Java
