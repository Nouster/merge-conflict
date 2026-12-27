---
mot: STRONG
titre: "ETag fort"
niveau: 2
voir_aussi: [ETAG, VALIDATOR]
docs:
  - titre: "MDN – En-tête ETag"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/ETag
defis:
  - affirmation: "Un ETag fort, sans préfixe `W/`, garantit une identité octet par octet."
    reponse: vrai
    explication: "Le préfixe W/ marque justement l'équivalence sans identité exacte."
    phrase: "Un ETag fort, sans préfixe `W/`, garantit une identité octet par octet."
  - affirmation: "Un ETag faible est suffisant pour reprendre un téléchargement par plages."
    reponse: faux
    explication: "Les plages exigent un validateur fort."
    phrase: "Un ETag faible (`W/`) ne suffit pas pour reprendre un téléchargement par plages."
---

## Définition

Un **ETag fort** identifie une version exacte de la ressource : deux réponses avec le même ETag fort sont identiques octet par octet. Il n'a pas de préfixe `W/`.

## Analogie

Le numéro de série exact d'un objet, là où la référence commerciale ne décrit que le modèle.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: image/png
ETag: "33a64df5"
```

## Pièges courants

- Un ETag fort ne tient plus si le serveur compresse différemment la réponse : l'identité octet par octet change.
- Un ETag faible (`W/`) ne suffit pas pour reprendre un téléchargement par plages.

## À retenir

- Un ETag fort, sans préfixe `W/`, garantit une identité octet par octet.
- Un ETag faible (`W/`) signale seulement une équivalence de contenu.
