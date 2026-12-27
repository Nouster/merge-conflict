---
mot: CODE
titre: Code de statut
niveau: 1
voir_aussi: [INFO, GONE]
docs:
  - titre: MDN – Codes de statut de réponse HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
defis:
  - affirmation: "Un code 5xx désigne une erreur côté serveur."
    reponse: vrai
    explication: "La centaine donne la famille : 5xx pour le serveur, 4xx pour le client."
    phrase: "Les centaines indiquent la famille : 2xx, 3xx, 4xx, 5xx."
  - affirmation: "Le libellé, comme Not Found, compte plus que le nombre."
    reponse: faux
    explication: "C'est le nombre qui fait foi ; le libellé peut varier."
    phrase: "Se fier au texte plutôt qu'au nombre : c'est le code qui compte, le libellé peut varier."
---

## Définition

Un **code de statut** est un nombre à trois chiffres que le serveur renvoie avec chaque réponse HTTP pour dire comment la requête s'est passée. Il se range par centaines : **2xx** réussite, **3xx** redirection, **4xx** erreur du client, **5xx** erreur du serveur.

## Analogie

Le feu tricolore : vert, orange, rouge, et la couleur dit quoi faire sans explication.

## En pratique

```http
HTTP/1.1 404 Not Found
Content-Type: text/html
```

## Pièges courants

- Se fier au texte plutôt qu'au nombre : c'est le code qui compte, le libellé peut varier.
- Lire un 200 comme un succès garanti : une API peut renvoyer 200 avec une erreur dans le corps.

## À retenir

- Le code à trois chiffres est la réponse à lire en premier.
- Les centaines indiquent la famille : 2xx, 3xx, 4xx, 5xx.
