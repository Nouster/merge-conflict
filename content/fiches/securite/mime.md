---
mot: MIME
titre: Type MIME
niveau: 2
voir_aussi: [NOSNIFF, UPLOAD, XSS]
docs:
  - titre: MDN – MIME types
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types
defis:
  - affirmation: "Le type MIME envoyé par un client prouve le contenu du fichier."
    reponse: faux
    explication: "Le client écrit ce qu'il veut."
    phrase: "Le type annoncé doit être vérifié côté serveur."
  - affirmation: "L'en-tête nosniff empêche le navigateur de deviner le type."
    reponse: vrai
    explication: "Il s'en tient au type déclaré."
    phrase: "Avec nosniff, le navigateur respecte Content-Type."
---

## Définition

Un **type MIME** indique **la nature d'un contenu** sous la forme `type/sous-type`. Le navigateur s'en sert pour décider d'afficher, d'exécuter ou de télécharger.

## Analogie

L'étiquette sur un bocal : utile, mais rien ne garantit qu'elle corresponde au contenu.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
X-Content-Type-Options: nosniff
```

## Pièges courants

- Valider un envoi sur la seule extension ou le seul type annoncé.
- Servir un fichier d'utilisateur en `text/html`.

## À retenir

- Le type annoncé doit être vérifié côté serveur.
- Avec nosniff, le navigateur respecte Content-Type.
- Déclarer le bon type et ajouter nosniff.
- Le type reçu d'un client n'est qu'une affirmation.
