---
mot: "EXCLUDE"
titre: "Exclusions locales"
niveau: 2
voir_aussi: [GLOB, USER]
docs:
  - titre: "Documentation Git – Exclusions locales"
    url: https://git-scm.com/docs/gitignore
defis:
  - affirmation: "Ce fichier est envoyé avec `git push`."
    reponse: faux
    explication: "Il reste en local."
    phrase: "Y mettre des règles dont toute l'équipe a besoin."
  - affirmation: "La syntaxe est celle de `.gitignore`."
    reponse: vrai
    explication: "Il n'est pas partagé."
    phrase: "Il n'est pas partagé."
---

## Définition

**`.git/info/exclude`** liste des motifs ignorés **pour ton seul clone**.

## Analogie

Un pense-bête personnel, pas affiché au mur.

## En pratique

```bash
echo "brouillon/" >> .git/info/exclude
```

## Pièges courants

- Y mettre des règles dont toute l'équipe a besoin.
- Le chercher dans les fichiers versionnés.

## À retenir

- Il n'est pas partagé.
- Il complète `.gitignore`.
