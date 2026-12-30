---
mot: FORMAT
titre: Type MIME
niveau: 2
voir_aussi: [MODEL, EMBED]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/MIME_type
defis:
  - reponse: vrai
    affirmation: "Le type MIME est transmis dans l'en-tête Content-Type."
    explication: "Le serveur le déclare pour que le client décode correctement."
    phrase: "Le type MIME est transmis dans l'en-tête Content-Type."
  - reponse: faux
    affirmation: "Le format d'une réponse est toujours deviné à partir de son contenu."
    explication: "Le serveur le déclare dans Content-Type."
    phrase: "Le client ne devrait pas deviner : le serveur déclare le format dans Content-Type."
---

## Définition

Le **format** d'un corps de message est décrit par son type MIME, comme application/json ou text/html. Il est transmis dans l'en-tête Content-Type, que le client utilise pour décoder la réponse.

## Analogie

C'est l'étiquette sur un colis : elle indique comment ouvrir le contenu.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
```

## Pièges courants

- Le client ne devrait pas deviner : le serveur déclare le format dans Content-Type.
- Un Content-Type faux fait mal interpréter le corps, même si les octets sont bons.

## À retenir

- Le type MIME est transmis dans l'en-tête Content-Type.
- Un type MIME a la forme type/sous-type, comme text/html.
