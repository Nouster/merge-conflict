---
mot: JAR
titre: "Archive JAR"
niveau: 1
voir_aussi: [BYTECODE, CLASSPATH]
docs:
  - titre: "The Java Tutorials – Using JAR Files"
    url: https://docs.oracle.com/javase/tutorial/deployment/jar/basicsindex.html
defis:
  - affirmation: "Un JAR peut être ouvert avec un outil ZIP."
    reponse: vrai
    explication: "Son format est bien le ZIP."
    phrase: "Un JAR est un ZIP de classes."
  - affirmation: "Un JAR embarque toujours toutes ses dépendances."
    reponse: faux
    explication: "Les dépendances sont souvent à part, sur le classpath."
    phrase: "Lancer `java -jar` sur une archive sans classe principale déclarée."
---

## Définition

Un JAR est une **archive au format ZIP** qui regroupe des classes compilées et des ressources.

## Analogie

Une valise : tout ce qu'il faut pour voyager, en un seul objet.

## En pratique

```bash
jar --create --file app.jar -C classes .
java -jar app.jar
```

## Pièges courants

- Lancer `java -jar` sur une archive sans classe principale déclarée.
- Croire qu'un JAR contient forcément les bibliothèques dont il dépend.

## À retenir

- Un JAR est un ZIP de classes.
- `java -jar` le lance.
