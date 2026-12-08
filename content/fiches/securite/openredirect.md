---
mot: OPENREDIRECT
titre: Redirection ouverte
niveau: 3
voir_aussi: [HSTS, SCOPE, OAUTH]
docs:
  - titre: OWASP – Unvalidated Redirects and Forwards Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html
defis:
  - affirmation: "Une redirection ouverte est sans gravité, puisqu'elle ne touche pas aux données."
    reponse: faux
    explication: "Elle rend crédibles les liens d'hameçonnage et peut voler des codes OAuth."
    phrase: "La juger sans gravité : elle rend crédibles les liens d'hameçonnage et peut voler des codes OAuth."
  - affirmation: "Ne rediriger que vers des chemins internes protège des redirections ouvertes."
    reponse: vrai
    explication: "Par exemple, n'accepter que « /… » sans domaine."
    phrase: "N'accepter que des chemins internes, ou une liste de destinations."
---

## Définition

Une **redirection ouverte** apparaît quand un site redirige vers **n'importe quelle URL** passée en paramètre. Le lien commence par le vrai domaine, ce qui rend un hameçonnage crédible ; dans OAuth, elle peut aussi faire fuiter un code d'autorisation.

## Analogie

Un panneau officiel « Suivez cette flèche » qu'un inconnu a le droit d'orienter vers où il veut.

## En pratique

```http
GET /connexion?suite=https://site-pirate.exemple/faux-login HTTP/1.1
Host: www.exemple.fr

HTTP/1.1 302 Found
Location: https://site-pirate.exemple/faux-login
```

## Pièges courants

- La juger sans gravité : elle rend crédibles les liens d'hameçonnage et peut voler des codes OAuth.
- Vérifier que l'URL « contient » le bon domaine : `https://exemple.fr.pirate.net` passe le test.

## À retenir

- Le site renvoie là où le paramètre lui dit.
- N'accepter que des chemins internes, ou une liste de destinations.
