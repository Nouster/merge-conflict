---
mot: JENKINS
titre: "Jenkins"
niveau: 2
voir_aussi: [MERGE, REPORT, STATUS]
docs:
  - titre: "www.jenkins.io – Jenkins"
    url: https://www.jenkins.io/doc/book/pipeline/
defis:
  - affirmation: "Jenkins se maintient soi-même."
    reponse: vrai
    explication: "Des plugins l'étendent."
    phrase: "Auto-hébergé."
  - affirmation: "Jenkins est un service entièrement géré."
    reponse: faux
    explication: "Trop de plugins fragilisent l'ensemble."
    phrase: "Jenkins n'est pas un service géré : ses mises à jour sont à votre charge."
---

## Définition

**Jenkins** est un serveur d'automatisation qu'on installe soi-même. Des plugins l'étendent.

## Analogie

Un atelier que l'on monte et entretient chez soi.

## En pratique

```text
pipeline { agent any; stages { stage('Test') { steps { sh 'npm test' } } } }
```

## Pièges courants

- Jenkins n'est pas un service géré : ses mises à jour sont à votre charge.
- Trop de plugins fragilisent l'ensemble.

## À retenir

- Auto-hébergé.
- Pipeline dans un Jenkinsfile.
