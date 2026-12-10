---
mot: MAIN
titre: main
niveau: 1
voir_aussi: [BRANCHE, SWITCH, DISTANT, ACTIVE]
docs:
  - titre: Documentation Git – git branch
    url: https://git-scm.com/docs/git-branch
defis:
  - affirmation: "`main` est une branche spéciale que Git protège."
    reponse: faux
    explication: "Ce n'est qu'un nom de branche par défaut : Git n'a aucune branche privilégiée."
    phrase: "Travailler directement sur `main` : un essai raté pollue la version stable."
  - affirmation: "Beaucoup de dépôts récents utilisent `main` plutôt que `master`."
    reponse: vrai
    explication: "GitHub l'a adopté par défaut en 2020."
    phrase: "Les essais se font sur d'autres branches."
---

## Définition

**`main`** est le nom habituel de la **branche principale** : celle qui porte la version stable du projet. Les autres branches partent d'elle et y reviennent.

## Analogie

Le tronc d'un arbre : les branches en partent et y reviennent.

## En pratique

```bash
git branch              # * main
git switch -c idee      # nouvelle branche à partir de main
git switch main         # retour à la principale
```

## Pièges courants

- Travailler directement sur `main` : un essai raté pollue la version stable.
- Chercher une règle spéciale de Git sur `main` : c'est un simple nom.

## À retenir

- Nom habituel de la branche principale.
- Les essais se font sur d'autres branches.
