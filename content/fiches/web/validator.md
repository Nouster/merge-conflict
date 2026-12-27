---
mot: VALIDATOR
titre: "Validateur de cache"
niveau: 2
voir_aussi: [ETAG, STRONG]
docs:
  - titre: "MDN – En-tête ETag"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/ETag
defis:
  - affirmation: "Le serveur répond 304 si le validateur envoyé correspond encore."
    reponse: vrai
    explication: "304 signifie que la copie locale reste valable."
    phrase: "Le serveur répond 304 si le validateur envoyé correspond encore."
  - affirmation: "Un validateur oblige toujours le navigateur à retélécharger la ressource."
    reponse: faux
    explication: "Un 304 évite justement le retéléchargement."
    phrase: "Un `304 Not Modified` réutilise la copie du cache : le corps n'est pas renvoyé."
---

## Définition

Un **validateur** est une empreinte (`ETag`) ou une date (`Last-Modified`) qui identifie une version de ressource. Le client le renvoie dans une requête conditionnelle, pour savoir si sa copie est encore bonne.

## Analogie

Le numéro d'édition imprimé sur une couverture : on compare avant de racheter le livre.

## En pratique

```http
GET /article.html HTTP/1.1
Host: exemple.fr
If-None-Match: "33a64df5"
```

## Pièges courants

- Un validateur ne sert que pour les requêtes conditionnelles : tant que la copie est fraîche, le cache répond sans revalider.
- Un `304 Not Modified` réutilise la copie du cache : le corps n'est pas renvoyé.

## À retenir

- Un validateur est une empreinte (`ETag`) ou une date (`Last-Modified`).
- Le serveur répond 304 si le validateur envoyé correspond encore.
