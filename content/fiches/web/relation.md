---
mot: "RELATION"
titre: "Relation de lien"
niveau: 2
voir_aussi: [SELF, NEXT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Link
defis:
  - reponse: vrai
    affirmation: "Les valeurs de relation standard sont enregistrées auprès de l'IANA."
    explication: "Le registre IANA des types de lien est public et référencé par la RFC 8288."
    phrase: "Les valeurs de relation standard sont enregistrées auprès de l'IANA."
  - reponse: faux
    affirmation: "Une relation est toujours un champ JSON choisi librement par l'API."
    explication: "Dans un lien, la relation est une valeur de type de lien, pas un champ de données."
    phrase: "Ne pas confondre la relation et l'URL : la relation décrit le lien, l'URL indique la cible."
---

## Définition

Une **relation** décrit le sens d'un lien entre la ressource courante et une autre, par exemple « next » pour la page suivante. Elle est portée par l'attribut `rel` ou l'en-tête `Link`, et ses valeurs standard sont enregistrées à l'IANA (cadre : RFC 8288).

## Analogie

C'est l'étiquette d'une flèche sur un plan : elle dit si la destination est « le suivant », « le parent » ou « l'original ».

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: application/json
Link: <https://api.example.com/articles?page=3>; rel="next"
```

## Pièges courants

- Ne pas confondre la relation et l'URL : la relation décrit le lien, l'URL indique la cible.
- Une relation inconnue peut être ignorée sans empêcher la lecture de la réponse.

## À retenir

- La relation précise le sens d'un lien, pas sa destination.
- Les valeurs de relation standard sont enregistrées auprès de l'IANA.
