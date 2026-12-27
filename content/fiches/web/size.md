---
mot: "SIZE"
titre: "Taille de page"
niveau: 2
voir_aussi: [TOTAL, COUNT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Length
defis:
  - reponse: vrai
    affirmation: "Un paramètre comme per_page fixe souvent le nombre d'éléments par page."
    explication: "Content-Length compte des octets, ce qui compte les accents double."
    phrase: "Un paramètre comme per_page fixe souvent le nombre d'éléments par page."
  - reponse: faux
    affirmation: "Content-Length compte le nombre de caractères du corps, pas ses octets."
    explication: "La longueur est exprimée en octets : un é en vaut deux en UTF-8."
    phrase: "Ne pas confondre Content-Length et nombre de caractères : la longueur est en octets, un é en vaut deux en UTF-8."
---

## Définition

Le **size** d'une page d'API est le nombre d'éléments renvoyés par réponse, souvent fixé par un paramètre comme `per_page`. En HTTP, la taille d'un corps est donnée en octets par Content-Length.

## Analogie

C'est le format d'un paquet de biscuits : il fixe combien on en reçoit à chaque fois.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
Content-Length: 5
```

## Pièges courants

- Ne pas confondre Content-Length et nombre de caractères : la longueur est en octets, un é en vaut deux en UTF-8.
- Le paramètre de taille ne concerne que la page demandée, pas le nombre total d'éléments.

## À retenir

- Content-Length compte des octets, pas des caractères.
- Un paramètre comme per_page fixe souvent le nombre d'éléments par page.
