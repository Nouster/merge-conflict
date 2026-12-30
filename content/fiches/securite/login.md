---
mot: LOGIN
titre: "Connexion"
niveau: 1
voir_aussi: [PASSWORD, USER, MFA]
docs:
  - titre: OWASP – Authentication Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
defis:
  - affirmation: "Connaître l'identifiant de quelqu'un suffit à prouver qu'on est lui."
    reponse: faux
    explication: "Il faut un secret ou une autre preuve."
    phrase: "Le login identifie puis authentifie l'utilisateur."
  - affirmation: "Un message d'erreur générique évite de révéler les comptes existants."
    reponse: vrai
    explication: "L'attaquant ne peut pas dresser la liste."
    phrase: "Un message d'échec ne dit pas si c'est l'identifiant ou le mot de passe."
---

## Définition

Le **login** est l'**action de s'identifier pour ouvrir une session** ; le mot désigne aussi l'identifiant saisi. On déclare qui l'on est, puis on le prouve.

## Analogie

Donner son nom à l'accueil puis montrer sa carte.

## En pratique

```http
POST /login HTTP/1.1
Host: exemple.com
Content-Type: application/x-www-form-urlencoded

identifiant=alice&motdepasse=exemple
```

## Pièges courants

- Envoyer le formulaire sans HTTPS.
- Répondre « identifiant inconnu », ce qui révèle quels comptes existent.

## À retenir

- Le login identifie puis authentifie l'utilisateur.
- Un message d'échec ne dit pas si c'est l'identifiant ou le mot de passe.
