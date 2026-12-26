---
mot: EXPECT
titre: "En-tête Expect: 100-continue"
niveau: 2
voir_aussi: [TRAILER, PREFER]
docs:
  - titre: "MDN – En-tête Expect"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Expect
defis:
  - affirmation: "`Expect: 100-continue` évite d'envoyer un gros corps refusé d'avance."
    reponse: vrai
    explication: "Le client attend le feu vert avant d'envoyer le corps."
    phrase: "`Expect: 100-continue` évite d'envoyer un gros corps refusé d'avance."
  - affirmation: "`Expect: 100-continue` force le serveur à accepter tout corps."
    reponse: faux
    explication: "Le serveur peut refuser, même après l'en-tête."
    phrase: "Sans `Expect`, le client envoie tout le corps d'emblée, même si le serveur va le refuser."
---

## Définition

L'en-tête **`Expect: 100-continue`** demande au serveur de confirmer qu'il accepte la requête avant l'envoi d'un corps lourd. Le serveur répond `100 Continue`, et seulement alors le client envoie le corps.

## Analogie

Demander au guichet si le dossier est recevable avant de porter les cartons.

## En pratique

```http
PUT /fichier.zip HTTP/1.1
Host: exemple.fr
Expect: 100-continue
Content-Length: 1048576
```

## Pièges courants

- Une valeur autre que `100-continue` peut donner `417 Expectation Failed`.
- Sans `Expect`, le client envoie tout le corps d'emblée, même si le serveur va le refuser.

## À retenir

- `Expect: 100-continue` évite d'envoyer un gros corps refusé d'avance.
- Un `100 Continue` est provisoire : une réponse finale suit toujours.
