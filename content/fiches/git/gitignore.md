---
mot: GITIGNORE
titre: .gitignore
niveau: 1
voir_aussi: [STATUS, ADD, DEPOT]
docs:
  - titre: Documentation Git – gitignore
    url: https://git-scm.com/docs/gitignore
defis:
  - affirmation: "Ajouter un fichier déjà commité au `.gitignore` ne suffit pas à le retirer du suivi."
    reponse: vrai
    explication: "Il faut d'abord `git rm --cached fichier`."
    phrase: "Croire qu'il retire un fichier déjà commité : il faut d'abord `git rm --cached fichier`."
  - affirmation: "Le `.gitignore` agit aussi sur les fichiers déjà suivis."
    reponse: faux
    explication: "Seulement sur ceux qui ne sont pas encore suivis."
    phrase: "N'agit que sur les fichiers pas encore suivis."
---

## Définition

Le fichier **`.gitignore`** liste les fichiers que Git ne doit **pas suivre** : dépendances téléchargées, fichiers compilés, journaux, secrets. Ils n'apparaissent plus dans `git status` et `git add .` les laisse de côté.

## Analogie

L'écriteau « réservé au personnel » sur une étagère : les rangeurs passent devant sans rien y prendre.

## En pratique

```bash
# .gitignore
node_modules/
target/
*.log
.env                      # jamais de secrets dans le dépôt
```

## Pièges courants

- Croire qu'il retire un fichier déjà commité : il faut d'abord `git rm --cached fichier`.
- Oublier `.env` : le secret part sur le dépôt distant au premier push.

## À retenir

- Liste ce que Git ne suit pas.
- N'agit que sur les fichiers pas encore suivis.
