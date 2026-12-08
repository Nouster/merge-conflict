---
mot: ENTETE
titre: En-tête
niveau: 1
voir_aussi: [CORPS, REQUETE, REPONSE, JSON]
docs:
  - titre: MDN – En-têtes HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers
defis:
  - affirmation: "Content-Type et content-type sont deux en-têtes différents."
    reponse: faux
    explication: "Les noms d'en-têtes ne tiennent pas compte des majuscules."
    phrase: "Croire que les majuscules comptent : `content-type` et `Content-Type` sont le même en-tête."
  - affirmation: "Sans Content-Type, le serveur peut mal lire un corps JSON."
    reponse: vrai
    explication: "C'est cet en-tête qui annonce le format du corps."
    phrase: "Envoyer du JSON sans `Content-Type: application/json` : le serveur peut refuser ou mal lire le corps."
---

## Définition

Un **en-tête** (header) est une ligne « Nom: valeur » placée entre la première ligne et le corps d'un message. Les en-têtes **décrivent le message** : son format (`Content-Type`), sa taille, sa langue, les autorisations…

## Analogie

Les mentions sur une enveloppe : destinataire, « fragile », « urgent ». Ce n'est pas la lettre, mais elles disent comment la traiter.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Length: 1256
Cache-Control: max-age=60
```

## Pièges courants

- Envoyer du JSON sans `Content-Type: application/json` : le serveur peut refuser ou mal lire le corps.
- Croire que les majuscules comptent : `content-type` et `Content-Type` sont le même en-tête.

## À retenir

- « Nom: valeur », un par ligne.
- Les en-têtes décrivent le message, le corps le contient.
