---
mot: ANALYSIS
titre: "Analyse statique"
niveau: 3
voir_aussi: [LINT, SCANNER, QUALITY, SMELL]
docs:
  - titre: "SonarQube – Documentation"
    url: https://docs.sonarsource.com/sonarqube-server/
defis:
  - affirmation: "L'analyse statique ne remplace pas les tests."
    reponse: vrai
    explication: "Elle n'exécute pas le code."
    phrase: "L'analyse statique complète les tests, sans les remplacer."
  - affirmation: "Un rapport sans alerte prouve que le programme est correct."
    reponse: faux
    explication: "Elle ne voit pas toutes les erreurs de logique."
    phrase: "Croire qu'un rapport propre prouve que le programme est correct."
---

## Définition

L'**analyse statique** (*static analysis*) **examine le code sans l'exécuter** pour repérer défauts, failles et duplications. Elle donne un retour tôt, avant même que les tests tournent.

## Analogie

Le correcteur orthographique : il relit le texte sans avoir besoin de le prononcer.

## En pratique

```bash
# lint : lecture des sources, aucune exécution
npx eslint src/
# envoie l'analyse à SonarQube après les tests
mvn verify sonar:sonar
```

## Pièges courants

- Croire qu'un rapport propre prouve que le programme est correct.
- Activer toutes les règles d'un coup et noyer l'équipe sous les alertes.

## À retenir

- L'analyse statique complète les tests, sans les remplacer.
- Un faux positif se justifie avant d'être ignoré.
