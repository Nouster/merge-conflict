---
mot: REQUETE
titre: Requête
niveau: 1
voir_aussi: [REPONSE, ENTETE, CORPS, GET]
docs:
  - titre: MDN – Messages HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Messages
defis:
  - affirmation: "Une requête HTTP a toujours un corps."
    reponse: faux
    explication: "Un GET, par exemple, n'en a pas."
    phrase: "Croire qu'une requête a toujours un corps : un GET n'en a pas."
  - affirmation: "En HTTP/1.1, l'en-tête Host est obligatoire."
    reponse: vrai
    explication: "Il dit à quel site s'adresse la requête."
    phrase: "Oublier l'en-tête `Host` : en HTTP/1.1, il est obligatoire."
---

## Définition

Une **requête** HTTP est le message du client : une première ligne (méthode, chemin, version), des en-têtes, puis parfois un corps. Elle dit **quoi faire** (la méthode) et **sur quoi** (le chemin).

## Analogie

Une commande au restaurant : le plat (le chemin), ce que tu veux en faire (la méthode) et quelques précisions (les en-têtes).

## En pratique

```http
POST /commandes HTTP/1.1
Host: api.exemple.fr
Content-Type: application/json
Content-Length: 28

{"livre": 42, "quantite": 1}
```

## Pièges courants

- Oublier l'en-tête `Host` : en HTTP/1.1, il est obligatoire.
- Croire qu'une requête a toujours un corps : un GET n'en a pas.

## À retenir

- Méthode, chemin et version ; en-têtes ; corps éventuel.
- Une requête, une réponse.
