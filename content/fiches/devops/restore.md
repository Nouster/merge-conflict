---
mot: RESTORE
titre: "Restauration"
niveau: 2
voir_aussi: [CDN, FREEZE, LOCAL]
docs:
  - titre: "GitHub Docs – Restauration"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching
defis:
  - affirmation: "Une sauvegarde se valide en la restaurant."
    reponse: vrai
    explication: "**Restaurer** remet des données ou un cache depuis une copie."
    phrase: "Depuis une copie."
  - affirmation: "Restaurer est sans risque sur une base en service."
    reponse: faux
    explication: "Restaurer sur la mauvaise base écrase les données."
    phrase: "Une restauration jamais essayée n'est pas garantie."
---

## Définition

**Restaurer** remet des données ou un cache depuis une copie.

## Analogie

Ressortir la photocopie.

## En pratique

```yaml
- uses: actions/cache/restore@v4
  with:
    path: ~/.npm
    key: npm-${{ hashFiles('package-lock.json') }}
```

## Pièges courants

- Une restauration jamais essayée n'est pas garantie.
- Restaurer sur la mauvaise base écrase les données.

## À retenir

- Depuis une copie.
- À tester.
