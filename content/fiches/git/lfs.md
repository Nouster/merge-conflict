---
mot: LFS
titre: Git LFS
niveau: 3
voir_aussi: [DEPOT, CLONE, PUSH]
docs:
  - titre: Git Large File Storage
    url: https://git-lfs.com/
defis:
  - affirmation: "Activer LFS retire automatiquement de l'historique les gros fichiers déjà commités."
    reponse: faux
    explication: "Ils y restent ; il faut `git lfs migrate`."
    phrase: "Activer LFS après avoir déjà commité les fichiers : ils restent dans l'historique, il faut `git lfs migrate`."
  - affirmation: "`git lfs track` écrit sa configuration dans `.gitattributes`."
    reponse: vrai
    explication: "Ce fichier doit être commité."
    phrase: "`track` écrit dans `.gitattributes`."
---

## Définition

**Git LFS** (*Large File Storage*) stocke les **gros fichiers binaires** (images, vidéos, modèles) **hors du dépôt**. L'historique ne garde qu'un petit fichier pointeur ; le vrai contenu est téléchargé seulement quand on en a besoin.

## Analogie

Un vestiaire : on garde le ticket dans sa poche, le manteau reste au comptoir jusqu'à ce qu'on le demande.

## En pratique

```bash
git lfs install
git lfs track "*.psd"         # ajoute la règle dans .gitattributes
git add .gitattributes maquette.psd
git commit -m "chore: maquette en LFS"
```

## Pièges courants

- Activer LFS après avoir déjà commité les fichiers : ils restent dans l'historique, il faut `git lfs migrate`.
- Oublier de commiter `.gitattributes` : les collègues ajoutent les fichiers sans LFS.

## À retenir

- Gros binaires hors du dépôt, pointeur dans l'historique.
- `track` écrit dans `.gitattributes`.
- À mettre en place avant le premier commit des fichiers.
