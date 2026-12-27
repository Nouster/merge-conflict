---
mot: SONARQUBE
titre: "SonarQube"
niveau: 2
voir_aussi: [TERRAFORM, LEADTIME, SYNC]
docs:
  - titre: "docs.sonarsource.com – SonarQube"
    url: https://docs.sonarsource.com/sonarqube-server/
defis:
  - affirmation: "Une quality gate peut bloquer une fusion."
    reponse: vrai
    explication: "**SonarQube** analyse le code et suit sa qualité dans le temps, avec des seuils."
    phrase: "Qualité suivie."
  - affirmation: "SonarQube remplace la revue humaine."
    reponse: faux
    explication: "Un seuil trop strict d'emblée est contourné."
    phrase: "Il ne remplace pas la revue : il ne comprend pas l'intention."
---

## Définition

**SonarQube** analyse le code et suit sa qualité dans le temps, avec des seuils.

## Analogie

Le carnet de santé du code.

## En pratique

```bash
sonar-scanner -Dsonar.projectKey=shop
```

## Pièges courants

- Il ne remplace pas la revue : il ne comprend pas l'intention.
- Un seuil trop strict d'emblée est contourné.

## À retenir

- Qualité suivie.
- Seuil bloquant possible.
