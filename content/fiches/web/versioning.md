---
mot: VERSIONING
titre: Versioning d'API
niveau: 2
voir_aussi: [OPENAPI, REDIRECTION, SERIALISER]
docs:
  - titre: Microsoft – Bonnes pratiques de conception d'API web
    url: https://learn.microsoft.com/fr-fr/azure/architecture/best-practices/api-design
defis:
  - affirmation: "Ajouter un champ à une réponse impose de créer une v2."
    reponse: faux
    explication: "Ajouter un champ ne casse en général aucun client."
    phrase: "Créer une nouvelle version pour un simple ajout de champ : ajouter ne casse en général personne."
  - affirmation: "Renommer un champ est un changement incompatible."
    reponse: vrai
    explication: "Les clients qui lisent l'ancien nom cassent."
    phrase: "Renommer ou supprimer un champ est incompatible ; en ajouter un, non."
---

## Définition

Le **versioning** d'une API permet un **changement incompatible** sans casser les clients existants : l'ancienne version continue de répondre pendant qu'ils migrent. On met la version dans le chemin (`/v2/livres`), dans un en-tête ou dans le type de contenu.

## Analogie

Une nouvelle ligne de bus qui remplace l'ancienne : on garde l'ancienne quelques mois, avec des panneaux, le temps que chacun change d'habitude.

## En pratique

```http
GET /v1/livres/42 HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 200 OK
Sunset: Sun, 31 Oct 2027 23:59:59 GMT
Link: </v2/livres/42>; rel="successor-version"
Content-Type: application/json

{"id": 42, "titre": "Les Misérables"}
```

## Pièges courants

- Créer une nouvelle version pour un simple ajout de champ : ajouter ne casse en général personne.
- Supprimer l'ancienne version sans prévenir : annoncer une date de fin (en-tête `Sunset`).

## À retenir

- Une nouvelle version pour un changement incompatible.
- Renommer ou supprimer un champ est incompatible ; en ajouter un, non.
- Annoncer la fin de l'ancienne version.
