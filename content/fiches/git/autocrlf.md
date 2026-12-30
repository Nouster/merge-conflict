---
mot: "AUTOCRLF"
titre: "core.autocrlf"
niveau: 3
voir_aussi: [EOL, ATTRIBUTES]
docs:
  - titre: "Documentation Git – core.autocrlf"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "`core.autocrlf` est partagé par le dépôt."
    reponse: faux
    explication: "C'est un réglage local."
    phrase: "Laisser chaque poste choisir sans `.gitattributes`."
  - affirmation: "`--renormalize` remet d'aplomb."
    reponse: vrai
    explication: "`input` convertit seulement au commit."
    phrase: "`input` convertit seulement au commit."
---

## Définition

**`core.autocrlf`** **convertit les fins de ligne** au checkout et au commit.

## Analogie

Un traducteur à la porte du dépôt.

## En pratique

```bash
git config --global core.autocrlf input
```

## Pièges courants

- Laisser chaque poste choisir sans `.gitattributes`.
- Activer la conversion sur des binaires.

## À retenir

- `input` convertit seulement au commit.
- `.gitattributes` prime pour l'équipe.
