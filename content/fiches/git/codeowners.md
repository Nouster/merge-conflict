---
mot: CODEOWNERS
titre: CODEOWNERS
niveau: 2
voir_aussi: [REVIEWER, PROTECTION, MENTION, CHECKS]
docs:
  - titre: GitHub – À propos des propriétaires du code
    url: https://docs.github.com/fr/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners
defis:
  - affirmation: "Le fichier CODEOWNERS interdit à d'autres de modifier un dossier."
    reponse: faux
    explication: "Il demande seulement une revue des propriétaires ; c'est la protection de branche qui rend l'approbation obligatoire."
    phrase: "Le laisser périmé : des personnes parties continuent d'être sollicitées."
  - affirmation: "Il se place dans le dossier `.github/`."
    reponse: vrai
    explication: "Il liste des chemins et les équipes responsables."
    phrase: "Revue demandée automatiquement."
---

## Définition

**CODEOWNERS** est un fichier qui indique **qui doit relire quoi** : `/docs/ @equipe-docs`. Quand une PR touche ces chemins, GitHub **demande automatiquement la revue** des propriétaires.

## Analogie

Le tableau d'affectation d'un immeuble : à chaque étage, son responsable.

## En pratique

```bash
mkdir -p .github
cat > .github/CODEOWNERS <<'TXT'
/docs/    @equipe-docs
*.sql     @equipe-donnees
TXT
git add .github/CODEOWNERS && git commit -m "Ajoute CODEOWNERS"
```

## Pièges courants

- Le laisser périmé : des personnes parties continuent d'être sollicitées.
- Croire qu'il bloque tout seul : il faut aussi la protection de branche.

## À retenir

- Chemins et responsables.
- Revue demandée automatiquement.
