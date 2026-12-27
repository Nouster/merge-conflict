---
mot: MISSING
titre: Manquant (404)
niveau: 1
voir_aussi: [GONE, INDEX]
docs:
  - titre: MDN – 404 Not Found
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404
defis:
  - affirmation: "Un 404 signifie que la ressource est introuvable à cette adresse."
    reponse: vrai
    explication: "Le code ne dit rien de plus sur l'existence passée de la ressource."
    phrase: "404 = ressource introuvable à cette adresse."
  - affirmation: "Un 404 signale une panne du serveur."
    reponse: faux
    explication: "Une panne serveur correspond à un 5xx ; le 404 désigne une ressource introuvable."
    phrase: "Traiter un 404 comme une panne serveur : la ressource n'existe simplement pas à cette adresse."
---

## Définition

Une valeur **manquante** est une information attendue qui n'est pas fournie : un champ de formulaire vide, un paramètre absent de l'adresse. En HTTP, le statut **404** signale qu'une ressource demandée est introuvable à cette adresse.

## Analogie

Une commande livrée sans l'un des articles attendus : la livraison est incomplète.

## En pratique

```javascript
const params = new URLSearchParams("?page=2");
console.log(params.get("tri")); // null : paramètre absent
```

## Pièges courants

- Traiter un 404 comme une panne serveur : la ressource n'existe simplement pas à cette adresse.
- Confondre un paramètre absent (null) et un paramètre vide (""): ce sont deux cas différents.

## À retenir

- 404 = ressource introuvable à cette adresse.
- Un paramètre absent ne vaut pas un paramètre vide.
