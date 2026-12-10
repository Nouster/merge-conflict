---
mot: JAR
titre: Fichier JAR
niveau: 1
voir_aussi: [ARCHIVE, LIVRABLE, TARGET]
docs:
  - titre: Oracle – JAR File Overview
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/jar/jar.html
defis:
  - affirmation: "Un JAR contient le code source `.java`."
    reponse: faux
    explication: "Il contient les classes compilées `.class`."
    phrase: "Un JAR contient les classes compilées, pas le code source."
  - affirmation: "Un JAR est un fichier zip."
    reponse: vrai
    explication: "On peut l'ouvrir avec n'importe quel outil zip."
    phrase: "Un JAR est un fichier zip."
---

## Définition

Un **JAR** (Java ARchive) regroupe les **classes compilées** d'une appli et ses ressources dans un seul fichier zip. Son `MANIFEST.MF` peut indiquer la classe à lancer avec `java -jar`.

## Analogie

Une valise faite : tout ce qu'il faut pour le voyage, dans un seul bagage.

## En pratique

```bash
java -jar target/boutique-1.4.0.jar
unzip -l target/boutique-1.4.0.jar | head   # c'est un zip
```

## Pièges courants

- Croire qu'un JAR simple contient ses dépendances : seul un « fat jar » les embarque.
- Oublier la classe principale dans le manifeste : `java -jar` refuse de le lancer.

## À retenir

- Un JAR contient les classes compilées, pas le code source.
- Un JAR est un fichier zip.
