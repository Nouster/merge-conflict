---
mot: COMMIT
titre: Commit
niveau: 1
voir_aussi: [ADD, LOG, SNAPSHOT, AMEND]
docs:
  - titre: Documentation Git – git commit
    url: https://git-scm.com/docs/git-commit
  - titre: Pro Git (en français)
    url: https://git-scm.com/book/fr/v2
---

## Définition

Un **commit** enregistre l'état du projet à un instant donné : les fichiers indexés, un **message**, un **auteur**, une date et un lien vers le commit précédent. Il est identifié par une **empreinte** (SHA-1) unique. Une suite de commits forme l'historique.

## Analogie

Une photo datée et légendée dans un album : on peut toujours revenir la regarder, et l'album raconte l'histoire du projet dans l'ordre.

## En pratique

```bash
git add src/Panier.java
git commit -m "feat(panier): calcule le total TTC"
git log --oneline -1     # a1b2c3d feat(panier): calcule le total TTC
```

## Pièges courants

- Écrire des messages vagues (« fix », « wip ») : l'historique devient illisible.
- Faire un énorme commit qui mélange plusieurs changements.
- Commiter des fichiers générés ou des secrets (mots de passe, clés).

## À retenir

- Un commit = un changement cohérent + un message clair.
- Identifié par une empreinte unique.
- Petits commits fréquents.
