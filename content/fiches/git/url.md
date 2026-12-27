---
mot: "URL"
titre: "Adresse d'un dépôt"
niveau: 2
voir_aussi: [ORIGIN, MIRROR]
docs:
  - titre: "Documentation Git – Adresse d'un dépôt"
    url: https://git-scm.com/docs/git-clone
defis:
  - affirmation: "Changer d'adresse impose de recloner."
    reponse: faux
    explication: "`git remote set-url` suffit."
    phrase: "Laisser un jeton dans une adresse HTTPS."
  - affirmation: "`git remote -v` affiche les adresses."
    reponse: vrai
    explication: "`set-url` change l'adresse."
    phrase: "`set-url` change l'adresse."
---

## Définition

L'**URL** d'un dépôt est l'**adresse** utilisée pour le cloner et l'échanger, en HTTPS ou en SSH.

## Analogie

L'adresse postale du dépôt.

## En pratique

```bash
git remote -v
git remote set-url origin git@github.com:ada/projet.git
```

## Pièges courants

- Laisser un jeton dans une adresse HTTPS.
- Garder l'ancienne adresse après un renommage.

## À retenir

- `set-url` change l'adresse.
- HTTPS et SSH mènent au même dépôt.
