---
mot: CONTENT
titre: Contenu
niveau: 1
voir_aussi: [TYPE, HEADER, RESPONSE]
docs:
  - titre: MDN – En-tête Content-Type
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Type
defis:
  - affirmation: "Content-Encoding compresse le contenu sans changer son type."
    reponse: vrai
    explication: "Content-Encoding décrit la compression appliquée, le type reste celui indiqué par Content-Type."
    phrase: "Oublier l'encodage de transfert : Content-Encoding (gzip, br) compresse le contenu sans changer son type."
  - affirmation: "L'en-tête Content-Type est lui-même le contenu du message."
    reponse: faux
    explication: "Un en-tête décrit le contenu ; il ne fait pas partie du corps."
    phrase: "Confondre contenu et en-tête : l'en-tête décrit le contenu, il ne l'est pas."
---

## Définition

Le **contenu** est ce qu'un message transporte après ses en-têtes : le corps de la réponse, comme une page HTML ou une image. Son format est donné par Content-Type.

## Analogie

Le contenu d'un colis ; l'étiquette Content-Type indique ce qu'on y trouve.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8

<h1>Bonjour</h1>
```

## Pièges courants

- Confondre contenu et en-tête : l'en-tête décrit le contenu, il ne l'est pas.
- Oublier l'encodage de transfert : Content-Encoding (gzip, br) compresse le contenu sans changer son type.

## À retenir

- Le contenu est le corps du message.
- Content-Type décrit son format.
