---
mot: "ARTIFACT"
titre: "Artefact de workflow"
niveau: 1
voir_aussi: ["WORKFLOW", "JOB"]
docs:
  - titre: "Documentation GitHub – Artefact de workflow"
    url: https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts
defis:
  - affirmation: "Un artifact est gardé pour toujours."
    reponse: faux
    explication: "Il a une durée de conservation."
    phrase: "Confondre artifact et cache : le cache accélère, l'artifact conserve un résultat."
  - affirmation: "Un job peut récupérer l'artifact d'un autre."
    reponse: vrai
    explication: "Un artifact conserve un résultat de job."
    phrase: "Un artifact conserve un résultat de job."
---

## Définition

Un **artifact** est un **fichier produit par un workflow** et conservé pour le télécharger ou le passer à un autre job.

## Analogie

Le plat terminé gardé au chaud pour la suite du service.

## En pratique

```bash
gh run download
```

## Pièges courants

- Confondre artifact et cache : le cache accélère, l'artifact conserve un résultat.
- Y déposer des secrets.

## À retenir

- Un artifact conserve un résultat de job.
- Il expire après un délai.
