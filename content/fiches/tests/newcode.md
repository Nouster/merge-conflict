---
mot: NEWCODE
titre: "New Code (Sonar)"
niveau: 3
voir_aussi: [QUALITY, COVERAGE, THRESHOLD]
docs:
  - titre: "SonarSource – Documentation"
    url: https://docs.sonarsource.com/
defis:
  - affirmation: "Le New Code se définit par rapport à une référence configurable."
    reponse: vrai
    explication: "Branche, version ou durée."
    phrase: "La référence se configure."
  - affirmation: "La couverture du code nouveau égale toujours la couverture globale."
    reponse: faux
    explication: "Les périmètres diffèrent."
    phrase: "Croire que la couverture globale et celle du code nouveau sont identiques."
---

## Définition

Dans Sonar, le **New Code** est **le code ajouté ou modifié depuis une référence** : version précédente, date ou branche. La Quality Gate peut s'y concentrer, sans exiger de corriger tout l'existant d'un coup.

## Analogie

Ranger ce qu'on sort aujourd'hui, sans vider tout le grenier.

## En pratique

```properties
# Définir la référence par une branche
sonar.newCode.referenceBranch=main
# Rapport de couverture JaCoCo
sonar.coverage.jacoco.xmlReportPaths=target/site/jacoco/jacoco.xml
```

## Pièges courants

- Croire que la couverture globale et celle du code nouveau sont identiques.
- Choisir une référence si ancienne que tout redevient nouveau.

## À retenir

- On juge d'abord ce qui change.
- La référence se configure.
