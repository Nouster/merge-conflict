---
mot: LOGIN
titre: Connexion (login)
niveau: 1
voir_aussi: [AUTH, REASON]
docs:
  - titre: MDN – Authentification (glossaire)
    url: https://developer.mozilla.org/en-US/docs/Glossary/Authentication
defis:
  - affirmation: "Un mot de passe ne doit jamais être placé dans l'URL d'une page de connexion."
    reponse: vrai
    explication: "Une URL est enregistrée dans l'historique et souvent dans les journaux."
    phrase: "Le secret ne se place jamais dans l'URL."
  - affirmation: "Un login réussi prouve l'autorisation à voir toutes les pages."
    reponse: faux
    explication: "Le login établit l'identité ; l'autorisation dépend ensuite des droits du compte."
    phrase: "Mettre le mot de passe dans l'URL : il finit dans l'historique et les journaux."
---

## Définition

Un **login** est la connexion à un compte, avec un identifiant et un secret (mot de passe, code). Une fois réussie, le serveur garde une session ou un jeton pour les requêtes suivantes.

## Analogie

Badger à l'entrée d'un immeuble : le badge sert ensuite pour chaque porte, selon ses droits.

## En pratique

```bash
curl -X POST https://exemple.fr/login \
  -d "utilisateur=ana"
```

## Pièges courants

- Mettre le mot de passe dans l'URL : il finit dans l'historique et les journaux.
- Préciser si l'identifiant existe : cela aide un attaquant à deviner des comptes.

## À retenir

- Un login prouve qui l'on est avant d'ouvrir un compte.
- Le secret ne se place jamais dans l'URL.
