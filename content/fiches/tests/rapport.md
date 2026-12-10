---
mot: RAPPORT
titre: Rapport de tests
niveau: 1
voir_aussi: [ECHEC, NOMMAGE, SUITE]
docs:
  - titre: Maven Surefire – Rapports
    url: https://maven.apache.org/surefire/maven-surefire-plugin/
defis:
  - affirmation: "Le rapport de tests ne liste que les tests en échec."
    reponse: faux
    explication: "Il liste aussi les réussis et les ignorés."
    phrase: "Le rapport liste les tests réussis, échoués et ignorés."
  - affirmation: "Maven écrit ses rapports de tests dans `target/surefire-reports`."
    reponse: vrai
    explication: "En XML et en texte."
    phrase: "Maven écrit ses rapports dans `target/surefire-reports`."
---

## Définition

Le **rapport** de tests liste les tests **réussis**, **échoués** et **ignorés**, avec pour chaque échec le message et la ligne. Maven l'écrit dans `target/surefire-reports` ; la CI l'affiche sur chaque pull request.

## Analogie

Le bulletin de notes : chaque matière, et une remarque là où ça coince.

## En pratique

```bash
# Lancer les tests et lire le résumé
mvn test
# Tests run: 42, Failures: 1, Errors: 0, Skipped: 2
ls target/surefire-reports/
```

## Pièges courants

- Ne lire que le total et pas le message d'échec.
- Ignorer les tests marqués « Skipped » : ils ne vérifient plus rien.

## À retenir

- Le rapport liste les tests réussis, échoués et ignorés.
- Maven écrit ses rapports dans `target/surefire-reports`.
