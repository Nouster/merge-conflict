---
mot: STAGE
titre: Étape d'un pipeline
niveau: 3
voir_aussi: [PIPELINE, BUILD, STEP, MAVEN]
docs:
  - titre: Jenkins – Pipeline Syntax
    url: https://www.jenkins.io/doc/book/pipeline/syntax/
defis:
  - affirmation: "Un stage regroupe plusieurs étapes sous un même nom."
    reponse: vrai
    explication: "Le bloc `steps` les contient."
    phrase: "Un stage regroupe des étapes sous un nom."
  - affirmation: "Placer les tests lents avant les rapides donne un retour plus tôt."
    reponse: faux
    explication: "C'est l'inverse."
    phrase: "Placer les tests lents avant les rapides : le retour arrive tard."
---

## Définition

Un stage est **une phase nommée d'un pipeline**, par exemple compiler, tester ou déployer. Il regroupe des étapes et montre d'un coup d'œil où la chaîne a cassé.

## Analogie

Une chaîne de montage à postes : une pièce refusée à un poste ne passe pas au suivant.

## En pratique

```text
pipeline {
  agent any
  stages {
    stage('Unitaires') {          // phase nommée
      steps { sh 'mvn test' }
    }
    stage('Intégration') {
      steps { sh 'mvn verify' }
    }
  }
}
```

## Pièges courants

- Tout mettre dans un seul stage : impossible de voir quelle phase a échoué.
- Placer les tests lents avant les rapides : le retour arrive tard.

## À retenir

- Un stage regroupe des étapes sous un nom.
- Les tests rapides passent en premier.
