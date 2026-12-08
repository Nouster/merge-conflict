---
mot: GITFLOW
titre: Git flow
niveau: 2
voir_aussi: [TRUNK, BRANCHE, MERGE, TAG]
docs:
  - titre: A successful Git branching model (Vincent Driessen)
    url: https://nvie.com/posts/a-successful-git-branching-model/
---

## Définition

**Git flow** est un modèle de branches **à longue durée** : `main` porte les versions publiées, `develop` intègre le travail en cours, et des branches `feature/`, `release/` et `hotfix/` vont de l'une à l'autre. Il convient aux logiciels livrés par versions.

## Analogie

Une imprimerie : les manuscrits passent par la relecture, puis l'épreuve, avant le tirage ; une erreur dans un livre déjà vendu a son circuit express.

## En pratique

```bash
git switch -c feature/panier develop
# ... commits, puis merge dans develop
git switch -c release/v1.4.0 develop
# ... merge dans main, tag v1.4.0, merge de main dans develop
```

## Pièges courants

- L'appliquer à une application livrée dix fois par jour : les branches longues créent des conflits.
- Oublier de reporter un `hotfix/` dans `develop` : le bug revient à la version suivante.

## À retenir

- `main` = publié, `develop` = en cours.
- Des branches `feature/`, `release/`, `hotfix/`.
- Plutôt pour des livraisons par versions.
