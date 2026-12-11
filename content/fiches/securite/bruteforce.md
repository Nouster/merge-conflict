---
mot: BRUTEFORCE
titre: Force brute
niveau: 2
voir_aussi: [CAPTCHA, BCRYPT, DDOS]
docs:
  - titre: OWASP – Blocking Brute Force Attacks
    url: https://owasp.org/www-community/controls/Blocking_Brute_Force_Attacks
defis:
  - affirmation: "Un mot de passe de 8 caractères résiste longtemps à la force brute."
    reponse: faux
    explication: "Avec une empreinte rapide volée, quelques heures peuvent suffire."
    phrase: "Croire qu'un mot de passe de 8 caractères suffit : avec une empreinte rapide volée, quelques heures peuvent suffire."
  - affirmation: "Ralentir les tentatives après quelques échecs freine la force brute."
    reponse: vrai
    explication: "Chaque essai coûte du temps à l'attaquant."
    phrase: "Parades : limiter et ralentir les essais, mots de passe longs, hachage lent."
---

## Définition

La **force brute** consiste à **essayer toutes les combinaisons** jusqu'à trouver le bon mot de passe, sans rien deviner. Elle ne vise pas une faille du code mais le **nombre d'essais** : la parade est de rendre chaque essai long ou rare.

## Analogie

Essayer toutes les combinaisons d'un cadenas à vélo : 0000, 0001, 0002… jusqu'au déclic.

## En pratique

```http
POST /connexion HTTP/1.1
Host: www.exemple.fr
Content-Type: application/json

{"email": "ada@exemple.fr", "motDePasse": "aaab"}

HTTP/1.1 429 Too Many Requests
Retry-After: 300
```

## Pièges courants

- Croire qu'un mot de passe de 8 caractères suffit : avec une empreinte rapide volée, quelques heures peuvent suffire.
- Bloquer définitivement un compte après 3 échecs : l'attaquant peut alors bloquer qui il veut.

## À retenir

- Tester toutes les combinaisons, sans finesse.
- Parades : limiter et ralentir les essais, mots de passe longs, hachage lent.
