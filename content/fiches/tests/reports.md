---
mot: REPORTS
titre: Rapports de test
niveau: 2
voir_aussi: [REPORT, MAVEN, GRADLE]
docs:
  - titre: "Maven Surefire Plugin"
    url: https://maven.apache.org/surefire/maven-surefire-plugin/
defis:
  - affirmation: "Surefire écrit ses résultats dans `target/surefire-reports`."
    reponse: vrai
    explication: "C'est son dossier par défaut."
    phrase: "Maven écrit dans `target/surefire-reports`."
  - affirmation: "Les rapports ne sont utiles que si tous les tests passent."
    reponse: faux
    explication: "Ils servent surtout en cas d'échec."
    phrase: "La CI doit les conserver même en cas d'échec."
---

## Définition

Les **reports** sont les fichiers que l'outil de build écrit après les tests : verdicts, durées, piles d'erreur. La CI les lit pour **afficher et conserver les résultats**.

## Analogie

Le bulletin remis après les examens : on le consulte sans repasser les épreuves.

## En pratique

```bash
# Maven : fichiers XML et texte
mvn test
ls target/surefire-reports/

# Gradle : page HTML
./gradlew test
ls build/reports/tests/test/
```

## Pièges courants

- Chercher la cause d'un échec dans la seule console, alors que le détail est dans les fichiers.
- Ne pas publier les fichiers quand la CI échoue, justement quand on en a besoin.

## À retenir

- Maven écrit dans `target/surefire-reports`.
- La CI doit les conserver même en cas d'échec.
