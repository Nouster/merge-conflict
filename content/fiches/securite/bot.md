---
mot: BOT
titre: "Bot"
niveau: 1
voir_aussi: [BOTNET, CAPTCHA]
docs:
  - titre: ANSSI – Glossaire
    url: https://cyber.gouv.fr/glossaire
defis:
  - affirmation: "`robots.txt` empêche techniquement tout bot d'accéder au site."
    reponse: faux
    explication: "C'est une simple indication, ignorée par les malveillants."
    phrase: "Un bot automatise des actions, utiles ou malveillantes."
  - affirmation: "Limiter les essais de connexion gêne les bots."
    reponse: vrai
    explication: "Tester des milliers de secrets devient impraticable."
    phrase: "Une limite de tentatives freine les bots d'attaque."
---

## Définition

Un **bot** est un **programme qui agit automatiquement**, souvent en imitant un utilisateur. Certains sont utiles, d'autres testent des mots de passe ou publient des messages indésirables.

## Analogie

Un automate qui frappe à toutes les portes sans jamais se fatiguer.

## En pratique

```bash
# Les robots polis s'annoncent et lisent les règles du site
curl -s https://www.exemple.fr/robots.txt
```

## Pièges courants

- Compter sur `robots.txt` pour bloquer un robot malveillant.
- Laisser un formulaire de connexion sans limite de tentatives.

## À retenir

- Un bot automatise des actions, utiles ou malveillantes.
- Une limite de tentatives freine les bots d'attaque.
