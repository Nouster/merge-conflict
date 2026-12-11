---
mot: CLEAN
titre: Clean
niveau: 3
voir_aussi: [GITIGNORE, STATUS, RESET]
docs:
  - titre: Documentation Git – git clean
    url: https://git-scm.com/docs/git-clean
defis:
  - affirmation: "Il faut lancer `git clean -n` avant de supprimer pour de bon."
    reponse: vrai
    explication: "`-n` montre ce qui serait supprimé."
    phrase: "Toujours `-n` d'abord."
  - affirmation: "Le reflog permet de récupérer les fichiers supprimés par `git clean`."
    reponse: faux
    explication: "Ces fichiers n'étaient pas suivis : aucun reflog ne les rend."
    phrase: "Aucun reflog ne les rend."
---

## Définition

**`git clean`** supprime les **fichiers non suivis** du dossier de travail : fichiers générés, essais oubliés. `-d` inclut les dossiers, `-x` aussi ce que `.gitignore` exclut. Ces fichiers n'ont jamais été commités : rien ne les rendra.

## Analogie

Vider la corbeille sans la regarder : pratique, mais on ne récupère rien après.

## En pratique

```bash
git clean -n       # Would remove build/  Would remove essai.txt
git clean -fd      # supprimer fichiers et dossiers non suivis
git clean -fdx     # et aussi ce que .gitignore exclut (node_modules…)
```

## Pièges courants

- Lancer `-fdx` sans `-n` avant : un `.env` local part avec le reste.
- Croire que `reset --hard` fait pareil : il ne touche pas aux fichiers non suivis.

## À retenir

- Supprime les fichiers non suivis.
- Toujours `-n` d'abord.
- Aucun reflog ne les rend.
