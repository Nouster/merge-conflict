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
defis:
  - affirmation: "Plus une branche vit longtemps, plus la fusion est facile."
    reponse: faux
    explication: "Plus elle vit, plus les conflits grossissent."
    phrase: "Garder des branches très longues : plus elles vivent, plus les conflits grossissent."
  - affirmation: "Une branche n'est qu'un pointeur vers un commit."
    reponse: vrai
    explication: "C'est pour ça qu'elle ne coûte presque rien."
    phrase: "Une branche = un pointeur vers un commit."
pas_a_pas:
  commits:
    - { id: a1, msg: init }
    - { id: b2, msg: panier }
    - { id: c3, msg: TTC, voie: 1, parents: [b2] }
    - { id: d4, msg: arrondi, voie: 1 }
  modes:
    - etapes:
        - legende: "main pointe sur b2."
          caches: [c3, d4]
          refs: [main@b2]
        - legende: "git switch -c feat/ttc : une nouvelle étiquette sur b2. Rien n'est copié."
          caches: [c3, d4]
          refs: [main@b2, feat/ttc@b2]
        - legende: "Chaque commit fait avancer feat/ttc, et main reste sur b2."
          refs: [main@b2, feat/ttc@d4]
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
