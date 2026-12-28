---
mot: COMPILER
titre: "Compiler (compilateur)"
niveau: 1
voir_aussi: [BUILD, JAR, PHASE]
docs:
  - titre: Oracle – The javac Command
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html
defis:
  - affirmation: "La JVM lit directement les fichiers `.java`."
    reponse: faux
    explication: "Elle lit le bytecode des `.class`."
    phrase: "Compiler traduit les `.java` en `.class` pour la JVM."
  - affirmation: "Une erreur de compilation arrête le build avant les tests."
    reponse: vrai
    explication: "Rien n'est livré."
    phrase: "Une erreur de compilation arrête le build avant les tests."
---

## Définition

Un **compiler** (compilateur) traduit le code source (`.java`) en **bytecode** (`.class`) que la JVM sait exécuter. `javac` en est un, Maven l'appelle pour nous ; l'image finale, elle, n'en a plus besoin.

## Analogie

Traduire une recette en anglais pour un chef qui ne lit que l'anglais.

## En pratique

```bash
javac -d out src/main/java/fr/acme/App.java
java -cp out fr.acme.App
```

## Pièges courants

- Compiler avec une version de Java plus récente que celle de la prod.
- Ignorer les avertissements du compilateur : ils annoncent souvent des bugs.

## À retenir

- Compiler traduit les `.java` en `.class` pour la JVM.
- Une erreur de compilation arrête le build avant les tests.
