---
mot: LOCATION
titre: En-tête Location
niveau: 2
voir_aussi: [REDIRECTION, CREE, DEPLACE]
docs:
  - titre: MDN – Location
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Location
defis:
  - affirmation: "`Location` n'apparaît que dans les redirections."
    reponse: faux
    explication: "Une réponse 201 l'utilise aussi."
    phrase: "Un 201 Created indique dans `Location` l'adresse de la nouvelle ressource."
  - affirmation: "Après une redirection 301, le navigateur suit `Location` tout seul."
    reponse: vrai
    explication: "Sans action de l'utilisateur."
    phrase: "Après un 3xx, le navigateur suit `Location` tout seul."
---

## Définition

L'en-tête de réponse **Location** donne une **adresse**. Avec un code 3xx, c'est la page où aller : le navigateur la suit seul. Avec un **201 Created**, c'est l'adresse de la ressource qui vient d'être créée.

## Analogie

Le panneau « Le magasin a déménagé : 12 rue des Lilas ».

## En pratique

```http
HTTP/1.1 201 Created
Location: /livres/42
Content-Type: application/json

{"id": 42, "titre": "Dune"}
```

## Pièges courants

- Renvoyer un 201 sans `Location` : le client ne sait pas où trouver la ressource créée.
- Mettre une adresse fournie par l'utilisateur dans `Location` sans la vérifier.

## À retenir

- Après un 3xx, le navigateur suit `Location` tout seul.
- Un 201 Created indique dans `Location` l'adresse de la nouvelle ressource.
