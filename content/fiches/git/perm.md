---
mot: "PERM"
titre: "Permission"
niveau: 2
voir_aussi: [ROLE, READ]
docs:
  - titre: "Documentation Git – Permission"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "Git enregistre tous les droits Unix d'un fichier."
    reponse: faux
    explication: "Seulement l'exécution."
    phrase: "Voir des fichiers « modifiés » seulement à cause des droits."
  - affirmation: "`--chmod=+x` marque un script exécutable."
    reponse: vrai
    explication: "Git suit le droit d'exécution."
    phrase: "Git suit le droit d'exécution."
---

## Définition

**Perm** abrège **permission** : le droit de lire, d'écrire ou d'exécuter.

## Analogie

La serrure d'un tiroir.

## En pratique

```bash
git update-index --chmod=+x script.sh
git config core.fileMode false
```

## Pièges courants

- Voir des fichiers « modifiés » seulement à cause des droits.
- Donner tous les droits pour faire taire une erreur.

## À retenir

- Git suit le droit d'exécution.
- `core.fileMode` peut l'ignorer.
