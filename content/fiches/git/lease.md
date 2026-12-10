---
mot: LEASE
titre: force-with-lease
niveau: 2
voir_aussi: [FORCEPUSH, FETCH, PUSH, TRACKING]
docs:
  - titre: Documentation Git – git push
    url: https://git-scm.com/docs/git-push
defis:
  - affirmation: "`--force-with-lease` force toujours, comme `--force`."
    reponse: faux
    explication: "Il refuse si le serveur a des commits que tu n'as pas encore récupérés."
    phrase: "Lancer `git fetch` juste avant : le contrôle est alors faussé, car on a vu le changement sans le regarder."
  - affirmation: "Un `fetch` récent permet à `--force-with-lease` de faire sa vérification."
    reponse: vrai
    explication: "Il compare avec ce que tu as vu du serveur."
    phrase: "Prudent : vérifie l'état du serveur."
---

## Définition

**`--force-with-lease`** est une **version prudente du push forcé** : il n'écrase que si **le serveur est tel que tu le crois**. Si quelqu'un a poussé entre-temps, il refuse.

## Analogie

Reprendre un colis seulement si le numéro de suivi est toujours celui qu'on connaît.

## En pratique

```bash
git fetch origin
git push --force-with-lease origin idee    # refusé si origin/idee a bougé
git config --global alias.pushf "push --force-with-lease"
```

## Pièges courants

- Lancer `git fetch` juste avant : le contrôle est alors faussé, car on a vu le changement sans le regarder.
- Croire qu'il protège contre tout : il ne protège que contre ce qu'on n'a pas encore vu.

## À retenir

- Prudent : vérifie l'état du serveur.
- À préférer à `--force`.
