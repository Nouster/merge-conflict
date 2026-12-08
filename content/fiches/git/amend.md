---
mot: AMEND
titre: git commit --amend
niveau: 3
voir_aussi: [COMMIT, SQUASH, REFLOG]
docs:
  - titre: Documentation Git – git commit
    url: https://git-scm.com/docs/git-commit
defis:
  - affirmation: "Un commit amendé change d'identifiant."
    reponse: vrai
    explication: "Il est recréé, d'où un push refusé s'il était déjà poussé."
    phrase: "Nouvel identifiant."
  - affirmation: "Amender un commit déjà poussé et partagé ne pose aucun problème."
    reponse: faux
    explication: "Les collègues ont encore l'ancien commit."
    phrase: "Amender un commit déjà poussé et partagé : les collègues ont l'ancien."
---

## Définition

**`git commit --amend`** remplace le **dernier commit** par une version corrigée : message modifié, fichier oublié ajouté. Le commit est recréé avec un **nouvel identifiant** : on ne l'utilise que sur un commit pas encore partagé.

## Analogie

Corriger une faute dans un e-mail encore dans le dossier « brouillons » : facile. Une fois envoyé, il faut écrire un nouveau message.

## En pratique

```bash
git commit -m "feat(panier): totla TTC"
git commit --amend -m "feat(panier): total TTC"   # corriger le message
git add src/PanierTest.java
git commit --amend --no-edit                      # ajouter un fichier oublié
```

## Pièges courants

- Amender un commit déjà poussé et partagé : les collègues ont l'ancien.
- Amender par réflexe et mélanger deux changements différents dans un commit.
- Oublier que le commit change d'identifiant (push refusé ensuite).

## À retenir

- Corrige le dernier commit.
- Nouvel identifiant.
- Seulement avant de partager.
