---
mot: REMOTE
titre: "Dépôt distant"
niveau: 1
voir_aussi: [LOCAL, REVERT, TLS]
docs:
  - titre: "Documentation Git – Dépôt distant"
    url: https://git-scm.com/docs/git-remote
defis:
  - affirmation: "`origin` est le nom habituel du dépôt distant."
    reponse: vrai
    explication: "`origin` est son nom habituel."
    phrase: "Dépôt ailleurs."
  - affirmation: "`origin` est un mot réservé obligatoire de Git."
    reponse: faux
    explication: "Une URL avec jeton dedans finit dans les logs."
    phrase: "`origin` n'est pas un mot-clé magique : c'est un nom par défaut."
---

## Définition

**Remote** qualifie ce qui vit sur une autre machine : un dépôt Git (`origin`), un cache de build, un moteur Docker ou un état Terraform partagé.

## Analogie

La copie commune rangée au bureau.

## En pratique

```bash
git remote add origin git@github.com:acme/app.git
git remote -v
```

## Pièges courants

- `origin` n'est pas un mot-clé magique : c'est un nom par défaut.
- Une URL avec jeton dedans finit dans les logs.

## À retenir

- Dépôt ailleurs.
- `origin` par convention.
