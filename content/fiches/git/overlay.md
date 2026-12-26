---
mot: "OVERLAY"
titre: "Mode overlay"
niveau: 3
voir_aussi: [SOURCE, ONLY]
docs:
  - titre: "Documentation Git – Mode overlay"
    url: https://git-scm.com/docs/git-checkout
defis:
  - affirmation: "En mode overlay, les fichiers en trop sont supprimés."
    reponse: faux
    explication: "Ils sont conservés."
    phrase: "Croire le dossier identique à la source après un overlay."
  - affirmation: "La différence compte pour un dossier."
    reponse: vrai
    explication: "En overlay, rien n'est retiré."
    phrase: "En overlay, rien n'est retiré."
---

## Définition

Le mode **overlay** **ne supprime pas** les fichiers absents de la source ; `--no-overlay` le fait.

## Analogie

Peindre par-dessus sans gratter.

## En pratique

```bash
git checkout --no-overlay v1 -- src
```

## Pièges courants

- Croire le dossier identique à la source après un overlay.
- Utiliser `--no-overlay` sur des fichiers non sauvés.

## À retenir

- En overlay, rien n'est retiré.
- `restore` retire par défaut.
