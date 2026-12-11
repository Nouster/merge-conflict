---
mot: PRUNE
titre: Prune
niveau: 2
voir_aussi: [FETCH, REMOTE, ORIGIN]
docs:
  - titre: Documentation Git – git fetch
    url: https://git-scm.com/docs/git-fetch
defis:
  - affirmation: "`git fetch --prune` ne touche pas aux branches locales."
    reponse: vrai
    explication: "Seules les références `origin/…` disparaissent."
    phrase: "Ne touche pas aux branches locales."
  - affirmation: "`git fetch --prune` et `git prune` font la même chose."
    reponse: faux
    explication: "`git prune` nettoie des objets internes, qu'on n'a presque jamais à lancer."
    phrase: "La confondre avec `git prune`, qui nettoie des objets internes et qu'on n'a presque jamais à lancer."
---

## Définition

Quand une branche est supprimée sur le serveur, sa copie locale `origin/…` reste. L'option **`--prune`** de `git fetch` efface ces **références distantes orphelines**, pour que `git branch -r` reflète vraiment le serveur.

## Analogie

Rayer de son carnet d'adresses les magasins qui ont fermé : ils n'existent plus, inutile de garder leur fiche.

## En pratique

```bash
git fetch --prune
#  - [deleted]   (none) -> origin/feat/panier
git config --global fetch.prune true   # à chaque fetch
```

## Pièges courants

- Croire qu'elle supprime ses branches locales : seules les références `origin/…` disparaissent.
- La confondre avec `git prune`, qui nettoie des objets internes et qu'on n'a presque jamais à lancer.

## À retenir

- Efface les `origin/…` supprimées sur le serveur.
- Ne touche pas aux branches locales.
- `fetch.prune true` pour l'automatiser.
