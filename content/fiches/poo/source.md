---
mot: SOURCE
titre: "Code source"
niveau: 1
voir_aussi: [CODE, COMPILE, BYTECODE]
docs:
  - titre: "The javac Command"
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html
defis:
  - affirmation: "Le code source est lisible par un humain."
    reponse: vrai
    explication: "C'est du texte."
    phrase: "Les `.java` sont les sources."
  - affirmation: "Le code source est du bytecode."
    reponse: faux
    explication: "Le bytecode est le résultat de la compilation."
    phrase: "Versionner les fichiers compilés avec les sources."
---

## Définition

Le code source est **le texte écrit par le programmeur**, dans des fichiers `.java`.

## Analogie

Le manuscrit, avant l'impression.

## En Java

```java
class Manuscrit { } // contenu d'un fichier Manuscrit.java
```

## Pièges courants

- Versionner les fichiers compilés avec les sources.
- Nommer un fichier autrement que sa classe publique.

## À retenir

- Les `.java` sont les sources.
- Les `.class` en sont tirés.
