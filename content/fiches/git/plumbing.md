---
mot: PLUMBING
titre: Plomberie
niveau: 3
voir_aussi: [PORCELAINE, BLOB, TREE, REFS]
docs:
  - titre: Pro Git – Plomberie et porcelaine
    url: https://git-scm.com/book/fr/v2/Les-tripes-de-Git-Plomberie-et-porcelaine
defis:
  - affirmation: "Les commandes de plomberie sont faites pour les débutants."
    reponse: faux
    explication: "Elles sont de bas niveau, pensées pour les scripts ; les débutants utilisent la « porcelaine »."
    phrase: "Les utiliser à la main pour des tâches courantes : la porcelaine est plus sûre."
  - affirmation: "`git cat-file` est une commande de plomberie."
    reponse: vrai
    explication: "Elle lit directement les objets de la base."
    phrase: "La porcelaine repose dessus."
---

## Définition

La **plomberie** désigne les **commandes de bas niveau** de Git (`cat-file`, `hash-object`, `update-ref`). Elles manipulent directement les objets et ont une **sortie stable**, donc utilisable dans des scripts.

## Analogie

Les tuyaux derrière le mur : on ne les voit pas, mais tout passe par eux.

## En pratique

```bash
git hash-object -w fichier.txt        # crée un blob
git update-ref refs/heads/test HEAD   # crée une branche sans git branch
git rev-parse HEAD                    # lit le hash d'un commit
```

## Pièges courants

- Les utiliser à la main pour des tâches courantes : la porcelaine est plus sûre.
- Parser la sortie d'une commande de porcelaine : elle peut changer, la plomberie est stable.

## À retenir

- Bas niveau, stable, pour les scripts.
- La porcelaine repose dessus.
