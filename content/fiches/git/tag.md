---
mot: TAG
titre: Tag
niveau: 2
voir_aussi: [COMMIT, PUSH, HEAD]
docs:
  - titre: Documentation Git – git tag
    url: https://git-scm.com/docs/git-tag
---

## Définition

Un **tag** (étiquette) est un nom **fixe** posé sur un commit, en général pour marquer une **version** publiée (`v1.2.0`). Contrairement à une branche, il ne bouge pas. Un tag **annoté** (`-a`) a son propre message, auteur et date ; c'est celui à utiliser pour les versions.

## Analogie

Un panneau commémoratif sur un bâtiment : il marque un moment précis de son histoire et ne se déplace pas.

## En pratique

```bash
git tag -a v1.2.0 -m "Version 1.2.0 : fiches notions"
git tag                           # lister les tags
git push origin v1.2.0            # les tags ne partent pas avec un push normal
git switch --detach v1.2.0        # se placer sur la version
```

## Pièges courants

- Oublier de pousser ses tags : ils restent locaux.
- Déplacer un tag déjà publié : les autres gardent l'ancien.
- Utiliser des tags légers pour les versions : pas de date ni de message.

## À retenir

- Un nom fixe sur un commit.
- Tags annotés pour les versions.
- `git push origin <tag>` pour les publier.
