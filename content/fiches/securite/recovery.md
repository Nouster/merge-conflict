---
mot: RECOVERY
titre: Récupération de compte
niveau: 1
voir_aussi: [PASSWORD, TOKEN, MFA]
docs:
  - titre: OWASP – Forgot Password Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
defis:
  - affirmation: "Le lien de réinitialisation peut rester valable des semaines."
    reponse: faux
    explication: "Il doit expirer vite."
    phrase: "Le lien de réinitialisation est à usage unique et expire vite."
  - affirmation: "Le site doit répondre pareil, que l'adresse existe ou non."
    reponse: vrai
    explication: "Pour ne pas révéler qui a un compte."
    phrase: "Le site répond pareil, que l'adresse existe ou non."
---

## Définition

La procédure de **mot de passe oublié** est une **porte d'entrée** aussi sensible que la connexion. Le lien envoyé doit contenir un jeton **aléatoire**, à **usage unique**, qui **expire vite**. Le site répond le même message, que l'adresse existe ou non.

## Analogie

Le double des clés confié au gardien : s'il le donne à n'importe qui, la serrure ne sert plus à rien.

## En pratique

```http
POST /mot-de-passe-oublie HTTP/1.1
Content-Type: application/json

{"email": "lea@exemple.fr"}

HTTP/1.1 202 Accepted
Content-Type: application/json

{"message": "Si ce compte existe, un lien a été envoyé."}
```

## Pièges courants

- Garder un lien de réinitialisation valable plusieurs jours, réutilisable.
- Afficher « adresse inconnue » : on révèle qui a un compte.

## À retenir

- Le lien de réinitialisation est à usage unique et expire vite.
- Le site répond pareil, que l'adresse existe ou non.
