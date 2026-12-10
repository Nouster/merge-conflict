---
mot: NOTES
titre: git notes
niveau: 3
voir_aussi: [MESSAGE, HASH, AUTEUR, REFS]
docs:
  - titre: Documentation Git – git notes
    url: https://git-scm.com/docs/git-notes
defis:
  - affirmation: "Ajouter une note à un commit change son hash."
    reponse: faux
    explication: "Les notes sont rangées à part : le hash ne bouge pas."
    phrase: "Croire qu'elles se partagent toutes seules : sans `push` explicite, elles restent locales."
  - affirmation: "Les notes ne sont pas poussées par défaut."
    reponse: vrai
    explication: "Il faut le demander avec `git push origin refs/notes/*`."
    phrase: "À pousser explicitement."
---

## Définition

**`git notes`** attache un **texte supplémentaire à un commit sans le modifier** : son hash reste le même. Les notes sont rangées sous `refs/notes`, à part, et ne partent pas avec un `push` ordinaire.

## Analogie

Un post-it collé sur une page, sans réécrire la page.

## En pratique

```bash
git notes add -m "Testé en recette le 12/03" a1b2c3d
git log -1 a1b2c3d                         # la note apparaît sous le message
git push origin refs/notes/commits
```

## Pièges courants

- Croire qu'elles se partagent toutes seules : sans `push` explicite, elles restent locales.
- Les utiliser pour des informations vitales : peu d'outils les affichent.

## À retenir

- Texte attaché, hash inchangé.
- À pousser explicitement.
