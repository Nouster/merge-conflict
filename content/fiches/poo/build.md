---
mot: BUILD
titre: "Build"
niveau: 1
voir_aussi: [COMPILE, JAR]
docs:
  - titre: "The Java Tutorials – Using JAR Files"
    url: https://docs.oracle.com/javase/tutorial/deployment/jar/basicsindex.html
defis:
  - affirmation: "Un build peut inclure les tests."
    reponse: vrai
    explication: "C'est courant avec Maven."
    phrase: "Un build doit être reproductible."
  - affirmation: "Le build se limite toujours à `javac`."
    reponse: faux
    explication: "Il ajoute souvent tests et empaquetage."
    phrase: "Livrer depuis son poste un build jamais refait à zéro."
---

## Définition

Le build est **la suite d'étapes qui produit le livrable** : compiler, tester, empaqueter.

## Analogie

Une chaîne de montage, de la pièce au produit emballé.

## En pratique

```bash
javac -d classes Main.java
jar --create --file app.jar --main-class Main -C classes .
```

## Pièges courants

- Livrer depuis son poste un build jamais refait à zéro.
- Confondre build et simple compilation.

## À retenir

- Un build doit être reproductible.
- Maven et Gradle l'automatisent.
