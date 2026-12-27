---
mot: ARTIFACT
titre: "Artefact"
niveau: 1
voir_aussi: [GITLAB, OUTPUT, RETRY]
docs:
  - titre: "GitHub Docs – Artefact"
    url: https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts
defis:
  - affirmation: "Un artefact permet de passer un fichier d'un job à un autre."
    reponse: vrai
    explication: "Il sert à le télécharger ou à le passer à un autre job."
    phrase: "Fichier produit et conservé par la CI."
  - affirmation: "Un artefact et un cache sont la même chose."
    reponse: faux
    explication: "Il expire après sa durée de conservation."
    phrase: "Un artefact n'est pas un cache : il conserve un résultat, pas un raccourci."
---

## Définition

Un **artefact** est un fichier produit par la CI et gardé après le job. Il sert à le télécharger ou à le passer à un autre job.

## Analogie

Le colis préparé à l'atelier, posé sur une étagère pour la livraison.

## En pratique

```yaml
- uses: actions/upload-artifact@v4
  with:
    path: target/app.jar   # gardé après le job
```

## Pièges courants

- Un artefact n'est pas un cache : il conserve un résultat, pas un raccourci.
- Il expire après sa durée de conservation.

## À retenir

- Fichier produit et conservé par la CI.
- Il passe d'un job à l'autre.
