---
mot: "AVATAR"
titre: "Avatar"
niveau: 1
voir_aussi: ["ACCOUNT"]
docs:
  - titre: "Documentation GitHub – Avatar"
    url: https://docs.github.com/en/get-started/learning-about-github/github-glossary
defis:
  - affirmation: "L'avatar est stocké dans chaque commit."
    reponse: faux
    explication: "Le commit ne contient que nom et e-mail."
    phrase: "Penser que l'avatar vient de Git : il vient de l'hébergeur."
  - affirmation: "Sans photo, un motif est généré."
    reponse: vrai
    explication: "L'avatar est lié au compte."
    phrase: "L'avatar est lié au compte."
---

## Définition

L'**avatar** est **l'image qui représente un compte** à côté de ses contributions.

## Analogie

La photo sur un badge.

## En pratique

```bash
gh api user --jq .avatar_url
```

## Pièges courants

- Penser que l'avatar vient de Git : il vient de l'hébergeur.
- Mettre une image dont on n'a pas les droits.

## À retenir

- L'avatar est lié au compte.
- Il suit les commits reliés par e-mail.
