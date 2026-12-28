---
mot: PIPELINE
titre: "Pipeline CI/CD"
niveau: 3
voir_aussi: ["DEPENDENCY", "HELM"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Si une étape de tests échoue, le déploiement n'a pas lieu."
    reponse: vrai
    explication: "Les étapes s'enchaînent et s'arrêtent sur échec."
    phrase: "Étapes enchaînées"
  - affirmation: "Le déploiement est toujours lancé avant les tests."
    reponse: faux
    explication: "Les tests précèdent le déploiement."
    phrase: "Déployer avant les tests : une erreur arrive en production."
---

## Définition

Suite d'**étapes automatiques** (build, tests, déploiement) déclenchée par un événement comme un commit.

## Analogie

Comme une chaîne de montage : chaque poste fait sa part avant le suivant.

## En pratique

```yaml
stages:
  - build
  - test
  - deploy
```

## Pièges courants

- Le lancer à la main : il doit démarrer à chaque push.
- Déployer avant les tests : une erreur arrive en production.

## À retenir

- Étapes enchaînées
- Un échec arrête la chaîne
