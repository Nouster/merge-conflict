---
mot: REPLACE
titre: "Remplacement (PUT)"
niveau: 2
voir_aussi: [PATCH, UPSERT]
docs:
  - titre: "MDN – Méthode PUT"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/PUT
defis:
  - affirmation: "Un PUT qui omet un champ peut effacer la valeur de ce champ."
    reponse: vrai
    explication: "PUT remplace la ressource entière : ce qui n'est pas renvoyé est perdu."
    phrase: "Oublier un champ dans un PUT : il sera effacé, alors qu'un PATCH l'aurait conservé."
  - affirmation: "PUT et PATCH font exactement la même chose."
    reponse: faux
    explication: "PUT remplace la ressource, PATCH ne modifie que les champs envoyés."
    phrase: "Confondre PUT et PATCH : PUT remplace, PATCH modifie partiellement."
---

## Définition

**Replace** désigne une mise à jour qui remplace toute la ressource par la représentation envoyée, avec la méthode PUT. Ce qui n'est pas renvoyé est considéré comme supprimé.

## Analogie

Refaire entièrement une fiche d'identité plutôt que de corriger une seule ligne.

## En pratique

```http
PUT /users/42 HTTP/1.1
Host: api.exemple.fr
Content-Type: application/json
```

## Pièges courants

- Oublier un champ dans un PUT : il sera effacé, alors qu'un PATCH l'aurait conservé.
- Confondre PUT et PATCH : PUT remplace, PATCH modifie partiellement.

## À retenir

- PUT remplace la ressource entière.
- Une requête PUT répétée donne le même résultat.
