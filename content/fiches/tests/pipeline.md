---
mot: PIPELINE
titre: "Pipeline"
niveau: 3
voir_aussi: [STAGE, STEP, BUILD, AUTOMATE]
docs:
  - titre: "Jenkins – Pipeline"
    url: https://www.jenkins.io/doc/book/pipeline/
defis:
  - affirmation: "La définition d'un pipeline peut être versionnée avec le code."
    reponse: vrai
    explication: "Le Jenkinsfile vit dans le dépôt."
    phrase: "Le pipeline est écrit dans un fichier versionné."
  - affirmation: "Relancer jusqu'au vert règle le problème."
    reponse: faux
    explication: "La cause reste présente."
    phrase: "Relancer un job rouge jusqu'au vert sans chercher la cause."
---

## Définition

Un **pipeline** est une **chaîne automatisée d'étapes** qui mène un commit vers un livrable. Si une étape échoue, les suivantes ne sont pas lancées par défaut.

## Analogie

Une chaîne de montage avec un contrôle à chaque poste.

## En pratique

```text
pipeline {
  agent any
  stages {
    stage('Test')    { steps { sh 'mvn verify' } }
    stage('Package') { steps { sh 'mvn package -DskipTests' } }
  }
}
```

## Pièges courants

- Placer les tests lents avant les vérifications rapides.
- Relancer un job rouge jusqu'au vert sans chercher la cause.

## À retenir

- Le pipeline est écrit dans un fichier versionné.
- Un retour rapide vaut mieux qu'un long enchaînement.
