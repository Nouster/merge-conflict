---
mot: PACKFILE
titre: Packfile
niveau: 3
voir_aussi: [LOOSE, BLOB, HASH, REPACK]
docs:
  - titre: Pro Git – Packfiles
    url: https://git-scm.com/book/fr/v2/Les-tripes-de-Git-Packfiles
defis:
  - affirmation: "Un packfile stocke chaque version complète de chaque fichier."
    reponse: faux
    explication: "Il stocke surtout des différences entre objets proches, ce qui économise l'espace."
    phrase: "Supprimer à la main un fichier du dossier `pack` : le dépôt devient corrompu."
  - affirmation: "`git gc` regroupe les objets en packfiles."
    reponse: vrai
    explication: "Cela réduit la taille du dépôt et accélère les opérations."
    phrase: "`git gc` les crée."
---

## Définition

Un **packfile** regroupe et **compresse** de nombreux objets dans **un seul fichier**, en les stockant comme des **différences** entre objets proches. Il est créé par `git gc` et utilisé aussi pour les échanges réseau.

## Analogie

Une valise sous vide : on ne garde que l'essentiel, et tout tient dans un seul sac.

## En pratique

```bash
git count-objects -v                 # objets isolés et packfiles
git gc                                # regroupe en packfile
ls .git/objects/pack/                 # le fichier .pack et son index .idx
```

## Pièges courants

- Supprimer à la main un fichier du dossier `pack` : le dépôt devient corrompu.
- Croire qu'un `git gc` perd l'historique : il ne fait que le ranger autrement.

## À retenir

- Objets regroupés et compressés.
- `git gc` les crée.
