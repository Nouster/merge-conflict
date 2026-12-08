---
mot: AUTHENTIFIER
titre: Authentifier
niveau: 1
voir_aussi: [MOTDEPASSE, MFA, SSO, ROLE]
docs:
  - titre: OWASP – Authentication Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
defis:
  - affirmation: "Une fois l'utilisateur authentifié, il peut tout faire dans l'application."
    reponse: faux
    explication: "Authentifier dit qui il est ; ce qu'il peut faire se vérifie ensuite (autorisation)."
    phrase: "Croire qu'un utilisateur authentifié peut tout faire : on vérifie ensuite ses droits."
  - affirmation: "Un message « mot de passe incorrect pour ce compte » aide un attaquant."
    reponse: vrai
    explication: "Il confirme que le compte existe."
    phrase: "Répondre « mot de passe incorrect pour ce compte » : cela confirme à l'attaquant que le compte existe."
---

## Définition

**Authentifier**, c'est vérifier qu'un utilisateur est **bien qui il prétend être**, grâce à une ou plusieurs preuves : ce qu'il sait, ce qu'il a, ce qu'il est. Ce qu'il a ensuite le droit de faire est une autre question.

## Analogie

Le contrôle du passeport à l'aéroport : on vérifie que c'est bien toi ; la carte d'embarquement dira dans quel avion tu montes.

## En pratique

```http
POST /connexion HTTP/1.1
Host: www.exemple.fr
Content-Type: application/json

{"email": "ada@exemple.fr", "motDePasse": "••••••••"}

HTTP/1.1 401 Unauthorized
Content-Type: application/json

{"erreur": "Identifiants incorrects"}
```

## Pièges courants

- Croire qu'un utilisateur authentifié peut tout faire : on vérifie ensuite ses droits.
- Répondre « mot de passe incorrect pour ce compte » : cela confirme à l'attaquant que le compte existe.

## À retenir

- Vérifier qui est l'utilisateur.
- Ce qu'il sait, ce qu'il a, ce qu'il est.
