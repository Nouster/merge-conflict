---
mot: ARTIFACT
titre: "Artefact"
niveau: 3
voir_aussi: [BUILD, PIPELINE, REPORT]
docs:
  - titre: "GitHub Docs – Artifacts"
    url: https://docs.github.com/en/actions/using-workflows/storing-workflow-data-as-artifacts
defis:
  - affirmation: "Sans condition particulière, l'étape qui suit des tests en échec est ignorée."
    reponse: vrai
    explication: "D'où le `if` sur l'envoi."
    phrase: "Publier le rapport seulement en cas de succès : il manque quand on en a besoin."
  - affirmation: "Les fichiers d'un runner hébergé restent disponibles après le job sans rien faire."
    reponse: faux
    explication: "Il faut les publier."
    phrase: "Sortie du build que l'on conserve."
---

## Définition

Un **artefact** est **un fichier produit par un build** et conservé : JAR, rapport de tests, trace Playwright. Il permet d'enquêter après la fin du job.

## Analogie

La boîte noire d'un avion : on la consulte après le vol.

## En pratique

```yaml
- name: Tests
  run: npx playwright test
- name: Garder le rapport
  if: ${{ !cancelled() }}
  uses: actions/upload-artifact@v4
  with:
    name: rapport-playwright
    path: playwright-report/
```

## Pièges courants

- Publier le rapport seulement en cas de succès : il manque quand on en a besoin.
- Publier un fichier qui contient des secrets.

## À retenir

- Sortie du build que l'on conserve.
- La publier même quand les tests échouent.
