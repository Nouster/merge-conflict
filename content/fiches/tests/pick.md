---
mot: PICK
titre: "Pick locator"
niveau: 2
voir_aussi: [LOCATOR, CODEGEN, INSPECT, ROLE]
docs:
  - titre: "Playwright – Test generator"
    url: https://playwright.dev/docs/codegen
defis:
  - affirmation: "Un localisateur par rôle est préférable à un long chemin CSS."
    reponse: vrai
    explication: "Il résiste mieux aux changements."
    phrase: "Retomber sur un long chemin CSS alors qu'un rôle suffit."
  - affirmation: "Le localisateur proposé n'a jamais besoin d'être relu."
    reponse: faux
    explication: "Il faut vérifier qu'il exprime l'intention."
    phrase: "Copier le localisateur proposé sans vérifier qu'il exprime l'intention."
---

## Définition

`Pick locator` est un outil de Playwright qui **propose un localisateur pour l'élément désigné à la souris**. Il évite d'écrire des sélecteurs CSS fragiles à la main.

## Analogie

Montrer quelqu'un du doigt pour qu'on vous donne son nom.

## En pratique

```bash
# ouvre le générateur et son inspecteur
npx playwright codegen http://localhost:3000
# cliquer sur « Pick locator », puis sur l'élément voulu :
#   getByRole('button', { name: 'Ajouter' })
```

## Pièges courants

- Copier le localisateur proposé sans vérifier qu'il exprime l'intention.
- Retomber sur un long chemin CSS alors qu'un rôle suffit.

## À retenir

- Désigner, puis copier le localisateur.
- Préférer rôle, libellé ou identifiant de test.
