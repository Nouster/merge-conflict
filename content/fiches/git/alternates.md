---
mot: ALTERNATES
titre: alternates
niveau: 3
voir_aussi: [PACKFILE, LOOSE, CLONE, DEPOT]
docs:
  - titre: Documentation Git – gitrepository-layout
    url: https://git-scm.com/docs/gitrepository-layout
defis:
  - affirmation: "Un dépôt qui utilise `alternates` peut supprimer l'autre dépôt sans risque."
    reponse: faux
    explication: "Si l'autre perd des objets, le premier devient corrompu."
    phrase: "Supprimer ou nettoyer le dépôt de référence : les clones qui s'y appuient se corrompent."
  - affirmation: "`alternates` évite de dupliquer les objets entre dépôts."
    reponse: vrai
    explication: "Un clone peut réutiliser les objets d'un autre sur le même disque."
    phrase: "`--reference` le met en place."
---

## Définition

Le fichier **`.git/objects/info/alternates`** indique **un autre dépôt dont on peut réutiliser les objets**, sans les copier. Il économise de l'espace quand de nombreux clones vivent sur le même serveur, mais **dépend** du dépôt partagé.

## Analogie

Emprunter les livres d'une bibliothèque voisine plutôt que de les racheter : tant qu'elle ne ferme pas.

## En pratique

```bash
git clone --reference /srv/git/gros-depot.git https://github.com/equipe/gros-depot.git copie
cat copie/.git/objects/info/alternates      # chemin vers /srv/git/gros-depot.git/objects
```

## Pièges courants

- Supprimer ou nettoyer le dépôt de référence : les clones qui s'y appuient se corrompent.
- Oublier `git repack -a -d` pour s'en détacher.

## À retenir

- Objets partagés, dépendance dangereuse.
- `--reference` le met en place.
