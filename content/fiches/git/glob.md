---
mot: "GLOB"
titre: "Motif à jokers"
niveau: 2
voir_aussi: [EXCLUDE, PATHS]
docs:
  - titre: "Documentation Git – Motif à jokers"
    url: https://git-scm.com/docs/gitignore
defis:
  - affirmation: "Un motif de `.gitignore` est une expression régulière."
    reponse: faux
    explication: "C'est un motif à jokers."
    phrase: "Le confondre avec une expression régulière."
  - affirmation: "`*.log` désigne tous les journaux."
    reponse: vrai
    explication: "`*` remplace une suite de caractères."
    phrase: "`*` remplace une suite de caractères."
---

## Définition

Un **glob** est un **motif à jokers** comme `*.log`, qui désigne plusieurs fichiers.

## Analogie

Une carte joker qui remplace n'importe quelle carte.

## En pratique

```bash
echo "*.log" >> .gitignore
git ls-files "*.js"
```

## Pièges courants

- Le confondre avec une expression régulière.
- Oublier les guillemets et laisser le shell développer le motif.

## À retenir

- `*` remplace une suite de caractères.
- `**` traverse les dossiers.
