---
mot: "SOURCE"
titre: "Option --source"
niveau: 3
voir_aussi: [ONLY, OVERLAY]
docs:
  - titre: "Documentation Git – Option --source"
    url: https://git-scm.com/docs/git-restore
defis:
  - affirmation: "`restore --source` déplace la branche."
    reponse: faux
    explication: "Il ne change que les fichiers."
    phrase: "Écraser des modifications en restaurant."
  - affirmation: "Sans elle, restore lit l'index."
    reponse: vrai
    explication: "`restore --source` vise un commit."
    phrase: "`restore --source` vise un commit."
---

## Définition

**`--source`** choisit **d'où viennent** les versions ou les références affichées.

## Analogie

Préciser de quelle archive on recopie.

## En pratique

```bash
git restore --source=HEAD~2 app.js
git log --all --source
```

## Pièges courants

- Écraser des modifications en restaurant.
- Oublier le chemin et tout restaurer.

## À retenir

- `restore --source` vise un commit.
- `log --source` montre la référence d'origine.
