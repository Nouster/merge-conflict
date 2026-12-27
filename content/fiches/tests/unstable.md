---
mot: UNSTABLE
titre: Build unstable
niveau: 2
voir_aussi: [FAILURE, BUILD, STABLE]
docs:
  - titre: "Jenkins – Pipeline Basic Steps"
    url: https://www.jenkins.io/doc/pipeline/steps/workflow-basic-steps/
defis:
  - affirmation: "Un build UNSTABLE peut avoir des tests en échec."
    reponse: vrai
    explication: "C'est le cas typique."
    phrase: "UNSTABLE : le build a abouti, mais des tests échouent."
  - affirmation: "Un build orange peut rester ainsi sans conséquence."
    reponse: faux
    explication: "Les nouveaux échecs s'y cachent."
    phrase: "Un build orange se corrige comme un build rouge."
---

## Définition

Dans Jenkins, **UNSTABLE** signale un build qui est allé au bout mais avec un **problème de qualité**, typiquement des tests en échec. FAILURE signale une erreur qui a fait échouer le build.

## Analogie

Une voiture qui roule avec un voyant allumé, contrairement à celle qui ne démarre pas.

## En pratique

```text
pipeline {
  agent any
  stages {
    stage('Tests') {
      steps { sh 'mvn test -Dmaven.test.failure.ignore=true' }
      post { always { junit '**/surefire-reports/*.xml' } } // tests rouges => UNSTABLE
    }
  }
}
```

## Pièges courants

- S'habituer à un build orange en permanence : les nouveaux échecs passent inaperçus.
- Confondre avec un test flaky, qui change de verdict sans changement du code.

## À retenir

- UNSTABLE : le build a abouti, mais des tests échouent.
- Un build orange se corrige comme un build rouge.
