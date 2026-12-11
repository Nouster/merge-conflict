---
mot: GET
titre: GET
niveau: 1
voir_aussi: [POST, REQUETE, URL, STATUT]
docs:
  - titre: MDN – GET
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Methods/GET
defis:
  - affirmation: "On peut utiliser GET pour supprimer une ressource, c'est plus simple."
    reponse: faux
    explication: "Un robot qui suit les liens supprimerait tout : GET ne doit rien modifier."
    phrase: "Utiliser GET pour supprimer ou modifier (`GET /supprimer?id=4`) : un robot qui suit les liens efface tout."
  - affirmation: "Une requête GET ne doit rien modifier sur le serveur."
    reponse: vrai
    explication: "GET sert seulement à lire."
    phrase: "GET lit, ne modifie pas."
---

## Définition

**GET** demande une ressource **sans rien modifier** côté serveur : afficher une page, lire une liste de livres. Une requête GET n'a pas de corps : ses paramètres passent dans l'URL.

## Analogie

Consulter un livre à la bibliothèque : tu le lis sur place, sans l'abîmer ni le changer de rayon.

## En pratique

```http
GET /livres?auteur=Hugo HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 200 OK
Content-Type: application/json

[{"id": 42, "titre": "Les Misérables"}]
```

## Pièges courants

- Utiliser GET pour supprimer ou modifier (`GET /supprimer?id=4`) : un robot qui suit les liens efface tout.
- Mettre un mot de passe dans l'URL : il reste dans l'historique et les journaux.

## À retenir

- GET lit, ne modifie pas.
- Paramètres dans l'URL, pas de corps.
