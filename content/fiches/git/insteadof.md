---
mot: "INSTEADOF"
titre: "url.insteadOf"
niveau: 3
voir_aussi: [REDIRECT, PROXY]
docs:
  - titre: "Documentation Git – url.insteadOf"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "`insteadOf` modifie l'URL dans le dépôt."
    reponse: faux
    explication: "La réécriture est faite à l'usage."
    phrase: "Oublier la règle et ne plus comprendre l'adresse utilisée."
  - affirmation: "`remote -v` montre le résultat."
    reponse: vrai
    explication: "L'adresse enregistrée ne change pas."
    phrase: "L'adresse enregistrée ne change pas."
---

## Définition

**`insteadOf`** **réécrit les adresses** à la volée.

## Analogie

Une règle de réexpédition du courrier.

## En pratique

```bash
git config --global url."git@github.com:".insteadOf https://github.com/
```

## Pièges courants

- Oublier la règle et ne plus comprendre l'adresse utilisée.
- Réécrire vers une source non fiable.

## À retenir

- L'adresse enregistrée ne change pas.
- `pushInsteadOf` ne vise que les push.
