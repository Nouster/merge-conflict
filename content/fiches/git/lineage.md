---
mot: "LINEAGE"
titre: "Lignée du code"
niveau: 2
voir_aussi: [ANCESTOR, CHILD]
docs:
  - titre: "Documentation Git – Lignée du code"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "Git ne sait suivre que des fichiers entiers."
    reponse: faux
    explication: "`git log -L` suit des lignes précises."
    phrase: "Croire qu'un fichier renommé perd forcément son passé."
  - affirmation: "`--follow` continue à travers un renommage."
    reponse: vrai
    explication: "`git log -L` suit des lignes précises."
    phrase: "`git log -L` suit des lignes précises."
---

## Définition

La **lignée** d'un code est la suite des commits qui l'ont fait évoluer jusqu'à son état actuel.

## Analogie

Un arbre généalogique, appliqué à quelques lignes de code.

## En pratique

```bash
git log -L 1,10:app.js
git log --follow -p app.js
```

## Pièges courants

- Croire qu'un fichier renommé perd forcément son passé.
- S'arrêter au dernier auteur d'une ligne.

## À retenir

- `git log -L` suit des lignes précises.
- `--follow` suit un fichier renommé.
