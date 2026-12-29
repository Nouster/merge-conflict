---
mot: REPARENT
titre: Changer de parent
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Changer de parent
  url: https://git-scm.com/docs/git-replace
defis:
- affirmation: Changer le parent d'un commit produit un nouveau hash.
  reponse: vrai
  explication: Même arbre, autre ascendance.
  phrase: Même arbre, autre ascendance
- affirmation: Changer de parent revient à faire un rebase du commit.
  reponse: faux
  explication: Le rebase rejoue les changements, ici les fichiers sont conservés.
  phrase: 'Le confondre avec un rebase : le rebase rejoue les changements, ici les fichiers sont conservés.'
---

## Définition

Reparent, c'est **rattacher un commit à un autre parent sans toucher à ses fichiers**. Le contenu reste identique, seule l'histoire change.

## Analogie

Déplacer une photo dans un autre album sans la retoucher.

## En pratique

```bash
# nouveau parent, même arbre
new=$(git commit-tree "HEAD^{tree}" -p main -m "Même contenu")
git log --oneline -2 $new
```

## Pièges courants

- Le confondre avec un rebase : le rebase rejoue les changements, ici les fichiers sont conservés.
- Croire que le hash reste le même : le parent entre dans son calcul.

## À retenir

- Même arbre, autre ascendance
- Le commit obtenu a un nouveau hash
