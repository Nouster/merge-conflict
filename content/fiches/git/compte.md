---
mot: "COMPTE"
titre: "Compte utilisateur"
niveau: 1
voir_aussi: ["PROFIL", "IDENTITE", "EMAIL"]
docs:
  - titre: "Documentation GitHub – Compte utilisateur"
    url: https://docs.github.com/en/get-started/learning-about-github/types-of-github-accounts
defis:
  - affirmation: "Git exige un compte pour enregistrer un commit."
    reponse: faux
    explication: "Git fonctionne sans aucun compte."
    phrase: "Partager un compte à plusieurs au lieu d'en créer un par personne."
  - affirmation: "Le compte sert chez l'hébergeur, pas dans Git seul."
    reponse: vrai
    explication: "Une personne, un compte."
    phrase: "Une personne, un compte."
---

## Définition

Un **compte** est ce qu'on ouvre chez l'hébergeur pour **posséder des dépôts** et **signer ses contributions**.

## Analogie

Une carte d'adhésion à un club, à ton nom.

## En pratique

```bash
git config --global user.email "ada@exemple.fr"
gh auth login
```

## Pièges courants

- Partager un compte à plusieurs au lieu d'en créer un par personne.
- Utiliser dans ses commits une adresse qui n'est pas liée au compte.

## À retenir

- Une personne, un compte.
- Les commits sont reliés au compte par l'adresse e-mail.
