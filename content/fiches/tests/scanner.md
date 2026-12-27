---
mot: SCANNER
titre: "SonarScanner"
niveau: 3
voir_aussi: [TOKEN, QUALITY, LINT, COVERAGE]
docs:
  - titre: "SonarQube – SonarScanner CLI"
    url: https://docs.sonarsource.com/sonarqube-server/latest/analyzing-source-code/scanners/sonarscanner/
defis:
  - affirmation: "Les tests se lancent avant, pour que la couverture soit disponible."
    reponse: vrai
    explication: "SonarQube importe les rapports produits."
    phrase: "Lancer les tests avant l'analyse pour fournir la couverture."
  - affirmation: "SonarScanner exécute lui-même les tests."
    reponse: faux
    explication: "Il se contente de lire les rapports."
    phrase: "Croire que SonarScanner lance les tests : il lit leurs rapports."
---

## Définition

Un **scanner** est un **programme qui parcourt un contenu pour en extraire des informations**. SonarScanner lit les sources et envoie son rapport au serveur SonarQube.

## Analogie

Le portique d'un aéroport : tout passe dedans, et les éléments suspects sont signalés.

## En pratique

```properties
# sonar-project.properties, lu par sonar-scanner
sonar.projectKey=api
sonar.sources=src/main/java
sonar.tests=src/test/java
```

## Pièges courants

- Croire que SonarScanner lance les tests : il lit leurs rapports.
- Confondre cet outil avec la classe `java.util.Scanner`, qui découpe une saisie.

## À retenir

- Lancer les tests avant l'analyse pour fournir la couverture.
- Le résultat se consulte sur le serveur.
