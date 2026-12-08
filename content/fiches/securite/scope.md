---
mot: SCOPE
titre: Scope
niveau: 3
voir_aussi: [OAUTH, CLAIM, JWT]
docs:
  - titre: oauth.net – OAuth Scopes
    url: https://oauth.net/2/scope/
defis:
  - affirmation: "Demander tous les scopes dès l'inscription simplifie et ne pose pas de problème."
    reponse: faux
    explication: "L'utilisateur refuse plus souvent, et un jeton volé ouvre tout."
    phrase: "Demander tous les droits dès le départ : l'utilisateur refuse plus souvent, et un jeton volé ouvre tout."
  - affirmation: "Un jeton limité au scope lecture:agenda ne permet pas de supprimer un événement."
    reponse: vrai
    explication: "Il n'a que les droits accordés."
    phrase: "Le jeton ne permet que les droits acceptés."
---

## Définition

Un **scope** est un **périmètre de droits** demandé par une application OAuth : `lecture:agenda`, `ecriture:photos`. L'utilisateur voit la liste sur l'écran de consentement, et le jeton d'accès ne permet **que** ce qui a été accepté.

## Analogie

La procuration chez le notaire : « pour vendre la voiture », pas « pour tout faire en mon nom ».

## En pratique

```http
GET /authorize?response_type=code&client_id=agenda-app&scope=lecture:agenda HTTP/1.1
Host: identite.exemple.fr
```

## Pièges courants

- Demander tous les droits dès le départ : l'utilisateur refuse plus souvent, et un jeton volé ouvre tout.
- Vérifier le scope dans l'appli cliente au lieu de l'API : c'est l'API qui doit refuser.

## À retenir

- Le jeton ne permet que les droits acceptés.
- Demander le minimum, au moment où on en a besoin.
