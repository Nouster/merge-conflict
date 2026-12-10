---
mot: HTTPS
titre: HTTPS
niveau: 1
voir_aussi: [SSH, TOKEN, DISTANT, CLONE]
docs:
  - titre: GitHub – Cloner un dépôt
    url: https://docs.github.com/fr/repositories/creating-and-managing-repositories/cloning-a-repository
defis:
  - affirmation: "Avec HTTPS, on se connecte avec son mot de passe GitHub."
    reponse: faux
    explication: "GitHub exige un jeton d'accès (token) à la place."
    phrase: "Saisir son mot de passe : GitHub le refuse pour Git, il faut un jeton."
  - affirmation: "Une adresse HTTPS et une adresse SSH mènent au même dépôt."
    reponse: vrai
    explication: "Seule la manière de s'identifier change."
    phrase: "Jeton à la place du mot de passe."
---

## Définition

**HTTPS** est la manière **la plus simple** de joindre un dépôt distant : l'adresse commence par `https://` et passe presque partout. On s'identifie avec un **jeton**.

## Analogie

L'entrée principale d'un bâtiment, ouverte à tous, avec un badge à présenter.

## En pratique

```bash
git clone https://github.com/equipe/projet.git
git remote -v        # origin  https://github.com/equipe/projet.git (fetch)
```

## Pièges courants

- Saisir son mot de passe : GitHub le refuse pour Git, il faut un jeton.
- Changer d'adresse sans mettre à jour `origin` : `git remote set-url` le fait.

## À retenir

- Simple, passe partout.
- Jeton à la place du mot de passe.
