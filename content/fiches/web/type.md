---
mot: TYPE
titre: Type MIME
niveau: 1
voir_aussi: [CONTENT, HEADER, TEXT]
docs:
  - titre: MDN – Type MIME
    url: https://developer.mozilla.org/en-US/docs/Glossary/MIME_type
defis:
  - affirmation: "Un type MIME s'écrit en deux parties, type et sous-type, séparées par une barre oblique."
    reponse: vrai
    explication: "Le format est toujours type/sous-type, comme image/png ou text/html."
    phrase: "Oublier que le type se compose de deux parties : type/sous-type, séparées par une barre oblique."
  - affirmation: "L'extension du nom de fichier détermine toujours le type MIME envoyé."
    reponse: faux
    explication: "C'est l'en-tête Content-Type envoyé par le serveur qui indique le type."
    phrase: "Croire que l'extension du fichier décide du type : c'est l'en-tête envoyé par le serveur qui compte."
---

## Définition

Un **type MIME** indique le format d'un contenu, sous la forme `type/sous-type`, comme `image/png`. Il est envoyé dans l'en-tête Content-Type pour que le navigateur sache comment lire les données.

## Analogie

L'étiquette sur un colis qui dit « fragile » ou « liquide » avant qu'on l'ouvre.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
```

## Pièges courants

- Croire que l'extension du fichier décide du type : c'est l'en-tête envoyé par le serveur qui compte.
- Oublier que le type se compose de deux parties : type/sous-type, séparées par une barre oblique.

## À retenir

- Format : type/sous-type.
- Annoncé par l'en-tête Content-Type.
