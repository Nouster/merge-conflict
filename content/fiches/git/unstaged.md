---
mot: UNSTAGED
titre: Modification unstaged
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Modification unstaged
  url: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository
defis:
- affirmation: git diff sans option affiche les modifications non indexées.
  reponse: vrai
  explication: git diff montre ce qui n'est pas indexé.
  phrase: git diff montre ce qui n'est pas indexé
- affirmation: Un git commit sans option enregistre aussi les modifications non indexées.
  reponse: faux
  explication: Sans git add, elle reste hors du commit.
  phrase: 'Croire que git commit -m la prend : sans git add, elle reste hors du commit.'
---

## Définition

Une modification unstaged est **présente sur le disque mais absente de l'index**. Elle ne fera pas partie du prochain commit tant qu'on ne l'ajoute pas.

## Analogie

Un article posé à côté du chariot, qui ne passera pas en caisse.

## En pratique

```bash
git init demo && cd demo
echo "v1" > a.txt && git add a.txt
echo "v2" >> a.txt   # modification non indexée
git status
git diff
```

## Pièges courants

- Croire que git commit -m la prend : sans git add, elle reste hors du commit.
- Annuler avec git restore sans regarder : la modification non indexée est perdue.

## À retenir

- git diff montre ce qui n'est pas indexé
- git add la fait entrer dans le prochain commit
