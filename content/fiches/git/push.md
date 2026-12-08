---
mot: PUSH
titre: Push
niveau: 1
voir_aussi: [PULL, REMOTE, ORIGIN, COMMIT]
docs:
  - titre: Documentation Git – git push
    url: https://git-scm.com/docs/git-push
defis:
  - affirmation: "Un secret poussé puis supprimé dans un commit suivant disparaît de l'historique."
    reponse: faux
    explication: "Il y reste."
    phrase: "Pousser des secrets : même supprimés ensuite, ils restent dans l'historique."
  - affirmation: "`--force-with-lease` est plus sûr que `--force`."
    reponse: vrai
    explication: "Il n'écrase que si personne n'a poussé entre-temps."
    phrase: "`--force-with-lease` plutôt que `--force`."
---

## Définition

**`git push`** envoie ses commits locaux vers le dépôt distant. Git refuse le push si le distant contient des commits que l'on n'a pas : il faut d'abord les récupérer (`pull` ou `fetch` + `rebase`). `--force` écrase l'historique distant : à éviter sur une branche partagée.

## Analogie

Poster ses pages dans le classeur commun du bureau : si quelqu'un y a ajouté des pages entre-temps, il faut d'abord les lire avant de ranger les siennes.

## En pratique

```bash
git push origin feat/panier-ttc        # envoyer la branche
git push -u origin feat/panier-ttc     # et la suivre : ensuite « git push » suffit
git push --force-with-lease            # écraser seulement si personne n'a poussé entre-temps
```

## Pièges courants

- `git push --force` sur `main` : les commits des collègues disparaissent du distant.
- Pousser des secrets : même supprimés ensuite, ils restent dans l'historique.
- Ne jamais pousser : le travail n'existe que sur une machine.

## À retenir

- Envoie les commits locaux vers le distant.
- Refusé si le distant a avancé : récupérer d'abord.
- `--force-with-lease` plutôt que `--force`.
