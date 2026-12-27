---
mot: REDIRECT
titre: "Redirection (redirect)"
niveau: 3
voir_aussi: [OPENREDIRECT, OAUTH, VALIDATE]
docs:
  - titre: "OWASP – Unvalidated Redirects and Forwards"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html
defis:
  - affirmation: "On peut rediriger vers n'importe quelle URL reçue en paramètre."
    reponse: faux
    explication: "Cela crée une redirection ouverte."
    phrase: "Une redirection doit viser une adresse autorisée."
  - affirmation: "OAuth renvoie l'utilisateur vers une `redirect_uri` enregistrée."
    reponse: vrai
    explication: "Elle doit correspondre exactement."
    phrase: "La redirect_uri est comparée à la liste enregistrée."
---

## Définition

Une **redirection** est une réponse (code 3xx) qui **envoie le navigateur vers une autre adresse**. Si la destination vient de l'utilisateur sans contrôle, un attaquant peut s'en servir pour le hameçonnage ou pour voler un code OAuth.

## Analogie

Un panneau de déviation : si n'importe qui peut le tourner, les voitures finissent n'importe où.

## En pratique

```http
HTTP/1.1 302 Found
Location: https://appli.exemple.fr/callback?code=abc&state=xyz
```

## Pièges courants

- Vérifier seulement que l'URL commence par le bon domaine.
- Accepter des adresses avec joker.

## À retenir

- Une redirection doit viser une adresse autorisée.
- La redirect_uri est comparée à la liste enregistrée.
- 3xx + Location.
