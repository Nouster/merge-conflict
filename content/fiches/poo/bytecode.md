---
mot: "BYTECODE"
titre: "Bytecode"
niveau: 1
voir_aussi: ["JVM", "COMPILATEUR", "PORTABILITE"]
docs:
  - titre: Spécification de la machine virtuelle Java
    url: https://docs.oracle.com/javase/specs/jvms/se21/html/index.html
defis:
  - affirmation: "Un fichier `.class` contient le code source."
    reponse: faux
    explication: "Il contient du bytecode, produit par le compilateur."
    phrase: "Croire qu'un `.class` contient le code source : il contient du bytecode."
  - affirmation: "Le même bytecode s'exécute sur tous les systèmes qui ont une JVM."
    reponse: vrai
    explication: "C'est ce qui rend Java portable."
    phrase: "Identique sur tous les systèmes."
---

## Définition

Le **bytecode** est le **code intermédiaire** contenu dans les fichiers `.class` : ni du texte lisible comme le source, ni du code machine. La **JVM** le lit et l'exécute sur chaque système.

## Analogie

Une partition : ni la note jouée, ni le texte parlé, mais une écriture que tout musicien sait jouer.

## En pratique

```bash
javac Chat.java      # source → bytecode
javap -c Chat        # affiche le bytecode lisible
```

## Pièges courants

- Croire qu'un `.class` contient le code source : il contient du bytecode.
- Confondre bytecode et code machine : le bytecode a besoin de la JVM pour tourner.

## À retenir

- Entre le source et la machine.
- Identique sur tous les systèmes.
