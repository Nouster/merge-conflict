---
mot: GATE
titre: GATE
niveau: 2
voir_aussi: []
docs:
- titre: docs.sonarsource.com
  url: https://docs.sonarsource.com/sonarqube-server/quality-standards-administration/managing-quality-gates/introduction-to-quality-gates
defis:
- affirmation: Condition bloquante.
  reponse: vrai
  explication: Une quality gate est une condition obligatoire pour continuer la livraison..
  phrase: Condition bloquante.
- affirmation: 'Bonne idée : la contourner en urgence par habitude.'
  reponse: faux
  explication: Elle ne protège plus rien.
  phrase: 'La contourner en urgence par habitude : elle ne protège plus rien.'
---

## Définition

Une **quality gate** est une condition obligatoire pour continuer la livraison.

## Analogie

Le portique avant le quai : sans billet valide, on ne passe pas.

## En pratique

```yaml
environment: production # exige une approbation avant de continuer
```

## Pièges courants

- La contourner en urgence par habitude : elle ne protège plus rien.
- Exiger des seuils irréalistes : l'équipe finit par les désactiver.

## À retenir

- Condition bloquante.
- Avant la promotion.
