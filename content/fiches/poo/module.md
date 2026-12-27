---
mot: MODULE
titre: "Module"
niveau: 2
voir_aussi: [PACKAGE, IMPORT]
docs:
  - titre: "The Java Tutorials – Class Members"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "Un module peut cacher des paquets publics."
    reponse: vrai
    explication: "Seuls les paquets exportés sortent."
    phrase: "Depuis Java 9."
  - affirmation: "Un module et un paquet sont la même chose."
    reponse: faux
    explication: "Un module contient des paquets."
    phrase: "Confondre module et paquet."
---

## Définition

Un module regroupe des paquets et **déclare ses dépendances et ce qu'il expose**.

## Analogie

Un service avec un guichet : seul ce qui y est présenté sort.

## En pratique

```bash
echo "module app { requires java.sql; exports app.api; }" > module-info.java
```

## Pièges courants

- Confondre module et paquet.
- Exporter tous les paquets.

## À retenir

- Depuis Java 9.
- Décrit dans `module-info.java`.
