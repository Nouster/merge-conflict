---
mot: "FORCE"
titre: "Push forcé"
niveau: 1
voir_aussi: ["PUSH", "LEASE"]
docs:
  - titre: "Documentation Git – Push forcé"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "`--force` fusionne les deux historiques."
    reponse: faux
    explication: "Il écrase le distant."
    phrase: "Forcer sur une branche partagée."
  - affirmation: "On évite de forcer `main`."
    reponse: vrai
    explication: "Forcer écrase le travail distant."
    phrase: "Forcer écrase le travail distant."
---

## Définition

**`--force`** écrase l'historique distant par le tien. **`--force-with-lease`** vérifie d'abord que personne n'a poussé.

## Analogie

Réécrire un tableau partagé sans regarder qui écrivait.

## En pratique

```bash
git push --force-with-lease
```

## Pièges courants

- Forcer sur une branche partagée.
- Utiliser `--force` quand `--force-with-lease` protège.

## À retenir

- Forcer écrase le travail distant.
- `--force-with-lease` est plus sûr.
