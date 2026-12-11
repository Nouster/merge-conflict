---
mot: GATE
titre: Quality Gate
niveau: 3
voir_aussi: [SONAR, SEUIL, COUVERTURE]
docs:
  - titre: SonarQube – Quality Gates
    url: https://docs.sonarsource.com/sonarqube-server/latest/instance-administration/analysis-functions/quality-gates/
defis:
  - affirmation: "La Quality Gate juge surtout l'ancien code du projet."
    reponse: faux
    explication: "Elle juge surtout le nouveau code."
    phrase: "La Quality Gate juge surtout le nouveau code."
  - affirmation: "Une Quality Gate en échec peut bloquer la fusion d'une pull request."
    reponse: vrai
    explication: "Quand elle est branchée sur la CI."
    phrase: "Une Quality Gate en échec peut bloquer une PR."
---

## Définition

La **Quality Gate** de SonarQube est une **barrière** : un ensemble de conditions (pas de nouveau bug, couverture du nouveau code ≥ 80 %, peu de duplication). Si elle échoue, la PR peut être **bloquée**. Elle vise le **nouveau code**, pour ne pas punir l'ancien.

## Analogie

Le contrôle de sécurité de l'aéroport : on ne passe pas tant que les conditions ne sont pas remplies.

## En pratique

```yaml
# Étape de CI : l'analyse attend le verdict de la Quality Gate
- name: Analyse SonarQube
  run: mvn verify sonar:sonar -Dsonar.qualitygate.wait=true
```

## Pièges courants

- Exiger le même niveau de l'ancien code dès le premier jour : la barrière bloque tout.
- Contourner la barrière au lieu de corriger le problème signalé.

## À retenir

- La Quality Gate juge surtout le nouveau code.
- Une Quality Gate en échec peut bloquer une PR.
