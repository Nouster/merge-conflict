---
mot: METASPACE
titre: "Metaspace"
niveau: 3
voir_aussi: [HEAP, JVM]
docs:
  - titre: "The Java Tutorials – About the Java Technology"
    url: https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html
defis:
  - affirmation: "Le metaspace a remplacé la PermGen."
    reponse: vrai
    explication: "C'est son rôle depuis Java 8."
    phrase: "Depuis Java 8."
  - affirmation: "Les objets du programme vivent dans le metaspace."
    reponse: faux
    explication: "Ils vivent dans le tas."
    phrase: "Confondre le metaspace et le tas des objets."
---

## Définition

Le metaspace est la **zone mémoire native des métadonnées de classes**.

## Analogie

Le catalogue d'une bibliothèque, à part des rayons.

## En pratique

```bash
java -XX:MaxMetaspaceSize=256m -jar app.jar
```

## Pièges courants

- Confondre le metaspace et le tas des objets.
- Charger des classes sans fin avec des chargeurs jamais libérés.

## À retenir

- Depuis Java 8.
- Hors du tas.
