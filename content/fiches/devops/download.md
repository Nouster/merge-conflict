---
mot: DOWNLOAD
titre: "Téléchargement d'artefact"
niveau: 1
voir_aussi: [BOOLEAN, LABEL, PERMISSIONS]
docs:
  - titre: "GitHub Docs – Téléchargement d'artefact"
    url: https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts
defis:
  - affirmation: "Un job récupère les fichiers d'un autre par un artefact."
    reponse: vrai
    explication: "Le job suivant travaille sur le même résultat."
    phrase: "Récupère un artefact."
  - affirmation: "Deux jobs d'un workflow partagent le même disque."
    reponse: faux
    explication: "Un nom différent de l'envoi ne trouve rien."
    phrase: "Un job ne voit pas les fichiers d'un autre sans passer par un artefact."
---

## Définition

**download-artifact** récupère un fichier gardé par un job précédent. Le job suivant travaille sur le même résultat.

## Analogie

Retirer un colis déposé en consigne.

## En pratique

```yaml
- uses: actions/download-artifact@v4
  with:
    name: app   # même nom qu'à l'envoi
```

## Pièges courants

- Un job ne voit pas les fichiers d'un autre sans passer par un artefact.
- Un nom différent de l'envoi ne trouve rien.

## À retenir

- Récupère un artefact.
- Indispensable entre jobs.
