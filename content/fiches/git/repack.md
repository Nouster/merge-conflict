---
mot: REPACK
titre: repack
niveau: 3
voir_aussi: [PACKFILE, LOOSE, MAINTENANCE, MONOREPO]
docs:
  - titre: Documentation Git – git repack
    url: https://git-scm.com/docs/git-repack
defis:
  - affirmation: "`git repack` supprime des commits."
    reponse: faux
    explication: "Il réorganise le stockage des objets, sans toucher à l'historique."
    phrase: "Le lancer sur un très gros dépôt à n'importe quelle heure : très gourmand en mémoire."
  - affirmation: "`git repack -a -d` regroupe tout en un seul packfile."
    reponse: vrai
    explication: "Les anciens sont supprimés ensuite."
    phrase: "Lourd sur un gros dépôt."
---

## Définition

**`git repack`** **regroupe les objets en packfiles** et peut rendre le stockage plus compact. Avec `-a -d`, il reconstruit **un seul packfile** et supprime les anciens. C'est ce que fait `git gc` en partie.

## Analogie

Remballer des cartons pour qu'ils prennent moins de place.

## En pratique

```bash
git count-objects -vH                 # taille avant
git repack -a -d --depth=50 --window=250
git count-objects -vH                 # taille après
```

## Pièges courants

- Le lancer sur un très gros dépôt à n'importe quelle heure : très gourmand en mémoire.
- Croire qu'il retire les objets orphelins : c'est le rôle de `gc --prune`.

## À retenir

- Réorganise, ne supprime pas l'historique.
- Lourd sur un gros dépôt.
