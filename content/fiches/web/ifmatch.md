---
mot: IFMATCH
titre: En-tête If-Match
niveau: 2
voir_aussi: [ETAG, PUT, CACHE]
docs:
  - titre: MDN – If-Match
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/If-Match
defis:
  - affirmation: "Si l'ETag ne correspond plus, le serveur écrase quand même."
    reponse: faux
    explication: "Il répond 412 et ne touche à rien."
    phrase: "Si l'ETag a changé, le serveur répond 412 et ne modifie rien."
  - affirmation: "`If-Match` empêche d'écraser la modification d'un autre."
    reponse: vrai
    explication: "C'est un verrou optimiste."
    phrase: "`If-Match` évite d'écraser la modification d'un autre."
---

## Définition

**If-Match** rend une requête **conditionnelle** : « fais-le seulement si la ressource a toujours cet **ETag** ». Si quelqu'un l'a modifiée entre-temps, le serveur répond **412 Precondition Failed** au lieu d'écraser son travail.

## Analogie

Le dossier partagé : « je le modifie, sauf si quelqu'un l'a changé depuis que je l'ai ouvert ».

## En pratique

```http
PUT /livres/42 HTTP/1.1
If-Match: "v7"
Content-Type: application/json

{"titre": "Dune", "pages": 412}
```

## Pièges courants

- Faire un `PUT` sans `If-Match` sur une ressource modifiée par plusieurs personnes.
- Confondre `If-Match` (pour écrire) et `If-None-Match` (souvent pour le cache).

## À retenir

- Si l'ETag a changé, le serveur répond 412 et ne modifie rien.
- `If-Match` évite d'écraser la modification d'un autre.
