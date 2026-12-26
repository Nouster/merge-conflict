---
mot: "SHORT"
titre: "git status --short"
niveau: 1
voir_aussi: ["STATUS", "ONELINE"]
docs:
  - titre: "Documentation Git – git status --short"
    url: https://git-scm.com/docs/git-status
defis:
  - affirmation: "`--short` modifie les fichiers."
    reponse: faux
    explication: "La commande ne fait qu'afficher."
    phrase: "Confondre les deux colonnes : index d'abord, dossier de travail ensuite."
  - affirmation: "`-s` est la forme courte."
    reponse: vrai
    explication: "`--short` résume une ligne par fichier."
    phrase: "`--short` résume une ligne par fichier."
---

## Définition

**`git status --short`** (`-s`) donne une version **compacte** : deux lettres d'état puis le chemin.

## Analogie

Un tableau d'affichage résumé au lieu du rapport complet.

## En pratique

```bash
git status --short
git status -sb
```

## Pièges courants

- Confondre les deux colonnes : index d'abord, dossier de travail ensuite.
- Lire `??` comme une erreur : c'est un fichier non suivi.

## À retenir

- `--short` résume une ligne par fichier.
- `??` signifie non suivi.
