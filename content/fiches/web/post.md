---
mot: POST
titre: POST
niveau: 1
voir_aussi: [GET, CORPS, REQUETE, JSON]
docs:
  - titre: MDN – POST
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Methods/POST
defis:
  - affirmation: "Les données d'un POST sont protégées, même sans HTTPS."
    reponse: faux
    explication: "Sans HTTPS, le corps passe en clair, comme l'URL."
    phrase: "Croire que les données d'un POST sont secrètes : sans HTTPS, elles passent en clair comme le reste."
  - affirmation: "Envoyer deux fois le même POST peut créer deux commandes."
    reponse: vrai
    explication: "POST n'est pas rejouable sans risque."
    phrase: "Deux POST identiques peuvent créer deux ressources."
---

## Définition

**POST** envoie des données au serveur pour qu'il les traite, le plus souvent pour **créer** quelque chose : un compte, une commande, un commentaire. Les données voyagent dans le **corps** de la requête.

## Analogie

Glisser une lettre dans une boîte aux lettres : tu déposes un contenu, le destinataire en fait quelque chose.

## En pratique

```http
POST /commandes HTTP/1.1
Host: api.exemple.fr
Content-Type: application/json

{"livre": 42, "quantite": 1}
```

## Pièges courants

- Croire que les données d'un POST sont secrètes : sans HTTPS, elles passent en clair comme le reste.
- Renvoyer le même POST en pensant que c'est sans effet : on peut créer deux commandes.

## À retenir

- POST envoie des données dans le corps.
- Deux POST identiques peuvent créer deux ressources.
