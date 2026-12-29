---
mot: GITLINK
titre: Gitlink
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Gitlink
  url: https://git-scm.com/docs/gitsubmodules
defis:
- affirmation: Le dépôt parent enregistre un commit précis de chaque sous-module.
  reponse: vrai
  explication: Le parent enregistre un hash de commit.
  phrase: Le parent enregistre un hash de commit
- affirmation: Le dépôt parent suit automatiquement les nouveaux commits d'un sous-module.
  reponse: faux
  explication: Il fige un commit précis.
  phrase: 'Croire que le parent suit la branche du sous-module : il fige un commit précis.'
---

## Définition

Un gitlink est **l'entrée d'arbre qui enregistre le commit d'un sous-module**. Le dépôt parent mémorise ainsi une version précise sans copier les fichiers.

## Analogie

Une référence de page dans un livre, au lieu de recopier le chapitre.

## En pratique

```bash
git submodule add URL lib
git commit -m "Ajoute lib"
# mode 160000 = gitlink
git ls-tree HEAD lib
```

## Pièges courants

- Croire que le parent suit la branche du sous-module : il fige un commit précis.
- Oublier de pousser le sous-module : les collègues reçoivent un commit introuvable.

## À retenir

- Le parent enregistre un hash de commit
- Pousser le sous-module avant le parent
