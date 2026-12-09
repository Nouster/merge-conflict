---
mot: "CLASSPATH"
titre: "Classpath"
niveau: 1
voir_aussi: ["JVM", "PACKAGE", "IMPORT"]
docs:
  - titre: The Java Tutorials – Le chemin des classes (PATH et CLASSPATH)
    url: https://docs.oracle.com/javase/tutorial/essential/environment/paths.html
defis:
  - affirmation: "`import` indique à la JVM où trouver les `.jar`."
    reponse: faux
    explication: "C'est le classpath qui le fait ; `import` ne sert qu'à écrire les noms plus courts."
    phrase: "Confondre `import` et classpath : `import` raccourcit un nom, le classpath dit où chercher les classes."
  - affirmation: "Une `ClassNotFoundException` signale souvent qu'une bibliothèque manque du classpath."
    reponse: vrai
    explication: "La JVM ne trouve pas la classe demandée."
    phrase: "`ClassNotFoundException` : le classpath est incomplet."
---

## Définition

Le **classpath** est la **liste des dossiers et des fichiers `.jar`** où la JVM cherche les classes à charger. On le règle avec l'option `-cp` ou avec un outil de build comme Maven.

## Analogie

Les rayons d'une bibliothèque où l'on autorise le bibliothécaire à chercher : un livre rangé ailleurs reste introuvable.

## En pratique

```bash
java -cp "lib/*:." Chat
```

## Pièges courants

- Confondre `import` et classpath : `import` raccourcit un nom, le classpath dit où chercher les classes.
- Oublier le dossier courant `.` : les classes qui y sont restent introuvables.

## À retenir

- Où la JVM cherche les classes.
- `ClassNotFoundException` : le classpath est incomplet.
