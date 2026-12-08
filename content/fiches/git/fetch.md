---
mot: FETCH
titre: Fetch
niveau: 2
voir_aussi: [PULL, REMOTE, ORIGIN, MERGE]
docs:
  - titre: Documentation Git – git fetch
    url: https://git-scm.com/docs/git-fetch
defis:
  - affirmation: "`git fetch` modifie les fichiers de ta branche."
    reponse: faux
    explication: "Il ne touche qu'aux branches distantes (`origin/…`)."
    phrase: "Croire que `fetch` modifie les fichiers : il ne touche qu'aux branches distantes."
  - affirmation: "`--prune` retire les branches distantes supprimées sur le serveur."
    reponse: vrai
    explication: "Sinon, elles restent affichées."
    phrase: "Oublier `--prune` : des branches distantes supprimées restent affichées."
---

## Définition

**`git fetch`** télécharge les nouveaux commits, branches et tags du dépôt distant **sans modifier** sa branche de travail. Les branches distantes (`origin/main`) sont mises à jour : on peut les comparer avec les siennes avant de décider d'intégrer.

## Analogie

Récupérer le courrier sans l'ouvrir : on sait ce qui est arrivé, et on décide ensuite quoi en faire.

## En pratique

```bash
git fetch origin
git log --oneline main..origin/main     # ce que les autres ont poussé
git diff main origin/main --stat
git merge origin/main                   # intégrer quand on est prêt
```

## Pièges courants

- Croire que `fetch` modifie les fichiers : il ne touche qu'aux branches distantes.
- Confondre `main` et `origin/main`.
- Oublier `--prune` : des branches distantes supprimées restent affichées.

## À retenir

- Télécharge sans intégrer.
- Met à jour `origin/…`.
- Regarder avant de fusionner.
