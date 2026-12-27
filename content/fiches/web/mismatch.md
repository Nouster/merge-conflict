---
mot: MISMATCH
titre: "Valeurs incohérentes"
niveau: 3
voir_aussi: [REFUSED]
docs:
  - titre: "MDN – Content-Length"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Length
defis:
  - affirmation: "Un mismatch est une incohérence entre deux valeurs censées être identiques."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Un mismatch est une incohérence entre deux valeurs censées être identiques."
    phrase: "Un mismatch est une incohérence entre deux valeurs censées être identiques."
  - affirmation: "Un mismatch désigne une réponse HTTP compressée."
    reponse: faux
    explication: "Le mot désigne une incohérence entre deux valeurs, pas une compression."
    phrase: "Comparer des valeurs de types différents, comme `\"12\"` et `12`, sans conversion : le résultat est faux."
---

## Définition

Un **mismatch** est une incohérence entre deux valeurs censées correspondre, par exemple un `Content-Length` annoncé différent du corps réellement reçu. Le client peut alors rejeter ou tronquer la réponse.

## Analogie

Une facture qui annonce 12 articles alors que le colis n'en contient que 9.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/plain
Content-Length: 12

Bonjour
```

## Pièges courants

- Croire que le serveur corrige seul un Content-Length faux : le client peut rejeter ou tronquer la réponse.
- Comparer des valeurs de types différents, comme `"12"` et `12`, sans conversion : le résultat est faux.

## À retenir

- Un mismatch est une incohérence entre deux valeurs censées être identiques.
- Un `Content-Length` qui ne correspond pas au corps peut faire échouer la lecture de la réponse.
