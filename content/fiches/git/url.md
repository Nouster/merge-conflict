---
mot: "URL"
titre: "Adresse du dépôt"
niveau: 1
voir_aussi: ["CLONE", "HTTPS", "SSH"]
docs:
  - titre: "Documentation Git – Adresse du dépôt"
    url: https://git-scm.com/docs/git-clone
defis:
  - affirmation: "Une URL SSH commence par `https://`."
    reponse: faux
    explication: "Elle commence par `git@`."
    phrase: "Mettre un jeton dans l'URL, qui reste dans la configuration."
  - affirmation: "On peut la changer avec `set-url`."
    reponse: vrai
    explication: "Une URL désigne le dépôt distant."
    phrase: "Une URL désigne le dépôt distant."
---

## Définition

L'**URL** du dépôt est l'adresse donnée à `git clone`, en **HTTPS** ou en **SSH**.

## Analogie

L'adresse postale où l'on va chercher le colis.

## En pratique

```bash
git remote -v
git remote set-url origin git@github.com:ada/projet.git
```

## Pièges courants

- Mettre un jeton dans l'URL, qui reste dans la configuration.
- Confondre l'adresse HTTPS et l'adresse SSH.

## À retenir

- Une URL désigne le dépôt distant.
- `git remote -v` l'affiche.
