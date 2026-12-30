---
mot: ERRORCODE
titre: "Code d'erreur métier"
niveau: 2
voir_aussi: [SAFE]
docs:
  - titre: "MDN – Codes de statut HTTP"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
defis:
  - affirmation: "Deux erreurs 400 différentes peuvent être distinguées grâce à leur code métier."
    reponse: vrai
    explication: "Le statut donne la catégorie, le code métier précise la cause."
    phrase: "Se fier au seul statut HTTP : deux erreurs 400 différentes restent indiscernables."
  - affirmation: "Un code métier remplace le statut HTTP, qui devient inutile."
    reponse: faux
    explication: "Le code métier complète le statut HTTP, il ne le remplace pas."
    phrase: "Croire que le code métier remplace le statut HTTP : il le complète seulement."
---

## Définition

Un **code d'erreur métier** est un identifiant stable, lisible par machine, qui précise la cause d'une erreur dans le corps de la réponse. Il complète le statut HTTP sans le remplacer.

## Analogie

Le numéro de dossier d'un guichet : le motif général ne suffit pas, le numéro indique exactement quoi traiter.

## En pratique

```json
{
  "status": 400,
  "code": "EMAIL_INVALIDE",
  "message": "L'adresse e-mail n'est pas valide."
}
```

## Pièges courants

- Se fier au seul statut HTTP : deux erreurs 400 différentes restent indiscernables.
- Croire que le code métier remplace le statut HTTP : il le complète seulement.

## À retenir

- Le statut HTTP dit la catégorie, le code métier dit la cause.
- Un code métier ne doit pas changer sans prévenir les clients.
