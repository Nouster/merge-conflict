---
mot: "PATHS"
titre: "Filtre de chemins"
niveau: 2
voir_aussi: [GLOB, TAGS]
docs:
  - titre: "Documentation GitHub – Filtre de chemins"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "`paths` choisit la branche qui déclenche."
    reponse: faux
    explication: "Il porte sur les fichiers."
    phrase: "Rendre obligatoire un workflow qui peut ne pas se lancer."
  - affirmation: "`paths-ignore` exclut des fichiers."
    reponse: vrai
    explication: "Le filtre porte sur les fichiers modifiés."
    phrase: "Le filtre porte sur les fichiers modifiés."
---

## Définition

La clé **`paths`** ne déclenche un workflow que si **certains fichiers** ont changé.

## Analogie

Un détecteur réglé sur une seule pièce.

## En pratique

```bash
grep -A3 "paths:" .github/workflows/ci.yml
```

## Pièges courants

- Rendre obligatoire un workflow qui peut ne pas se lancer.
- Oublier un dossier dans le filtre.

## À retenir

- Le filtre porte sur les fichiers modifiés.
- Des motifs à jokers sont permis.
