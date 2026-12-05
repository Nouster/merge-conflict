---
mot: BRANCHE
titre: Branche
niveau: 1
voir_aussi: [COMMIT, HEAD, MERGE, CHECKOUT]
docs:
  - titre: Documentation Git – git branch
    url: https://git-scm.com/docs/git-branch
  - titre: Documentation Git – git switch
    url: https://git-scm.com/docs/git-switch
---

## Définition

Une **branche** est une ligne de développement indépendante. Techniquement, c'est un simple **pointeur** vers un commit, qui avance à chaque nouveau commit. On crée une branche par fonctionnalité ou correction, puis on la fusionne dans la branche principale.

## Analogie

Une bifurcation sur un chemin de randonnée : on part explorer un sentier sans quitter la carte, et on peut rejoindre le chemin principal plus loin.

## En pratique

```bash
git switch -c feat/panier-ttc     # créer la branche et s'y placer
git branch                        # lister les branches locales
git switch main                   # revenir sur main
git branch -d feat/panier-ttc     # supprimer une branche fusionnée
```

## Pièges courants

- Travailler directement sur `main`.
- Garder des branches très longues : plus elles vivent, plus les conflits grossissent.
- Oublier de supprimer les branches fusionnées.

## À retenir

- Une branche = un pointeur vers un commit.
- Une branche par sujet, courte.
- `git switch -c` pour créer et changer.
