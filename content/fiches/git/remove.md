---
mot: "REMOVE"
titre: "Retirer (git rm)"
niveau: 1
voir_aussi: ["ADD", "RESTORE"]
docs:
  - titre: "Documentation Git – Retirer (git rm)"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "`git rm` efface le fichier de tout l'historique."
    reponse: faux
    explication: "Les anciens commits le gardent."
    phrase: "Utiliser `git rm` en voulant seulement arrêter de suivre : il faut `--cached`."
  - affirmation: "On retire un dépôt distant avec `git remote remove`."
    reponse: vrai
    explication: "`--cached` garde le fichier sur le disque."
    phrase: "`--cached` garde le fichier sur le disque."
---

## Définition

**`git rm`** **supprime un fichier** suivi et prépare cette suppression.

## Analogie

Rayer une ligne de l'inventaire et jeter l'objet.

## En pratique

```bash
git rm ancien.txt
git rm --cached secret.env
git remote remove upstream
```

## Pièges courants

- Utiliser `git rm` en voulant seulement arrêter de suivre : il faut `--cached`.
- Oublier de valider la suppression.

## À retenir

- `--cached` garde le fichier sur le disque.
- La suppression reste à valider.
