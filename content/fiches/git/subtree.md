---
mot: SUBTREE
titre: Subtree
niveau: 3
voir_aussi: [SUBMODULE, DEPOT, MONOREPO, MERGE]
docs:
  - titre: Atlassian – Git subtree
    url: https://www.atlassian.com/fr/git/tutorials/git-subtree
defis:
  - affirmation: "Un subtree n'est qu'un pointeur vers un autre dépôt."
    reponse: faux
    explication: "C'est un sous-module qui l'est : un subtree copie le contenu et l'historique."
    phrase: "Modifier le sous-dossier sans le renvoyer vers le dépôt d'origine : les deux divergent."
  - affirmation: "Avec un subtree, `git clone` suffit pour récupérer tout le code."
    reponse: vrai
    explication: "Aucune étape d'initialisation supplémentaire."
    phrase: "`clone` suffit."
---

## Définition

**`git subtree`** **intègre un autre dépôt dans un sous-dossier**, en copiant son contenu (et son historique) dans le tien. Contrairement à un sous-module, un simple `clone` suffit, mais **les mises à jour sont plus lourdes**.

## Analogie

Greffer un morceau d'un autre jardin dans le tien : il devient une partie du tien.

## En pratique

```bash
git subtree add --prefix=libs/outils https://github.com/equipe/outils.git main --squash
git subtree pull --prefix=libs/outils https://github.com/equipe/outils.git main --squash
```

## Pièges courants

- Modifier le sous-dossier sans le renvoyer vers le dépôt d'origine : les deux divergent.
- Oublier `--squash` : tout l'historique du dépôt greffé entre dans le tien.

## À retenir

- Contenu copié, pas simple pointeur.
- `clone` suffit.
