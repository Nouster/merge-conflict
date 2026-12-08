---
mot: MIME
titre: Type MIME
niveau: 3
voir_aussi: [ACCEPT, PREFLIGHT, GZIP]
docs:
  - titre: MDN – Types MIME
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/MIME_types
defis:
  - affirmation: "Le type MIME n'a pas d'importance si le corps est bien écrit."
    reponse: faux
    explication: "Le serveur s'y fie pour lire le corps : un mauvais type donne un 415 ou une erreur de lecture."
    phrase: "Envoyer du JSON avec `Content-Type: text/plain` : le serveur répond 415 ou lit mal le corps."
  - affirmation: "Accept liste les formats que le client veut recevoir."
    reponse: vrai
    explication: "Content-Type, lui, décrit ce qu'on envoie."
    phrase: "`Content-Type` : ce que j'envoie ; `Accept` : ce que je veux."
---

## Définition

Un **type MIME** (ou type de média) décrit le format d'un contenu sous la forme `type/sous-type` : `text/html`, `application/json`, `image/png`. On le trouve dans `Content-Type` (le format du corps envoyé) et dans `Accept` (les formats que le client veut recevoir).

## Analogie

L'étiquette « surgelé », « fragile » ou « liquide » sur un colis : elle dit comment l'ouvrir et le ranger.

## En pratique

```http
POST /avis HTTP/1.1
Host: api.exemple.fr
Content-Type: text/plain

{"note": 5}

HTTP/1.1 415 Unsupported Media Type
```

## Pièges courants

- Envoyer du JSON avec `Content-Type: text/plain` : le serveur répond 415 ou lit mal le corps.
- Servir un fichier JavaScript avec un mauvais type : le navigateur refuse de l'exécuter.

## À retenir

- `type/sous-type`, comme `application/json`.
- `Content-Type` : ce que j'envoie ; `Accept` : ce que je veux.
- 415 : type envoyé non pris en charge.
