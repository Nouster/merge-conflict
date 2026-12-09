---
mot: "PORTABILITE"
titre: "Portabilité"
niveau: 1
voir_aussi: ["JVM", "BYTECODE", "COMPILATEUR"]
docs:
  - titre: Documentation Java – JDK
    url: https://docs.oracle.com/en/java/javase/21/install/overview-jdk-installation.html
defis:
  - affirmation: "Un programme Java compilé sous Windows ne tourne pas sous Linux."
    reponse: faux
    explication: "Le même bytecode tourne sur toute JVM."
    phrase: "Recompiler pour chaque système : le même bytecode convient partout, seule la JVM change."
  - affirmation: "La JVM rend les programmes Java portables."
    reponse: vrai
    explication: "Elle cache les différences entre systèmes."
    phrase: "C'est la JVM qui s'adapte."
---

## Définition

La **portabilité** est la capacité d'un programme à **tourner sans modification sur plusieurs systèmes**. En Java, le compilateur produit du **bytecode** identique, et chaque système a sa **JVM** pour l'exécuter.

## Analogie

Un livre traduit une fois dans une langue universelle : chaque pays a son lecteur, mais on n'imprime qu'une édition.

## En pratique

```bash
javac Chat.java     # une seule compilation
java Chat           # sous Windows, Linux ou macOS : même résultat
```

## Pièges courants

- Recompiler pour chaque système : le même bytecode convient partout, seule la JVM change.
- Croire qu'elle est parfaite : chemins, retours à la ligne ou bibliothèques natives peuvent encore différer.

## À retenir

- Même programme, plusieurs systèmes.
- C'est la JVM qui s'adapte.
