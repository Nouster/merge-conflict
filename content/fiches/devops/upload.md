---
mot: UPLOAD
titre: "Envoi d'artefact"
niveau: 1
voir_aussi: [LINUX, SCHEDULE, WINDOWS]
docs:
  - titre: "GitHub Docs – Envoi d'artefact"
    url: https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts
defis:
  - affirmation: "Les fichiers d'un runner hébergé disparaissent après le job."
    reponse: vrai
    explication: "Sans lui, ils disparaissent avec la machine."
    phrase: "Garde des fichiers."
  - affirmation: "Un fichier créé dans un job reste sur le runner pour toujours."
    reponse: faux
    explication: "Envoyer tout le dépôt peut publier des secrets."
    phrase: "Le runner hébergé est jeté après le job : rien n'y reste."
---

## Définition

**upload-artifact** enregistre des fichiers du runner pour les garder. Sans lui, ils disparaissent avec la machine.

## Analogie

Déposer son travail au casier avant de partir.

## En pratique

```yaml
- uses: actions/upload-artifact@v4
  with:
    name: app
    path: dist/
```

## Pièges courants

- Le runner hébergé est jeté après le job : rien n'y reste.
- Envoyer tout le dépôt peut publier des secrets.

## À retenir

- Garde des fichiers.
- Nom et chemin.
