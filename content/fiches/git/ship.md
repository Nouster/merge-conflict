---
mot: "SHIP"
titre: "Livrer"
niveau: 2
voir_aussi: [LGTM, ROLLOUT]
docs:
  - titre: "Documentation GitHub – Livrer"
    url: https://docs.github.com/en/get-started/using-github/github-flow
defis:
  - affirmation: "Un code fusionné est toujours déjà chez les utilisateurs."
    reponse: faux
    explication: "La fusion ne déploie pas forcément."
    phrase: "Livrer un vendredi soir sans plan de retour."
  - affirmation: "Une release marque une version livrée."
    reponse: vrai
    explication: "Livrer, c'est mettre entre les mains des utilisateurs."
    phrase: "Livrer, c'est mettre entre les mains des utilisateurs."
---

## Définition

**Ship** est le mot familier pour **livrer** un changement aux utilisateurs.

## Analogie

Le bateau qui quitte enfin le quai.

## En pratique

```bash
gh release create v1.2.0 --generate-notes
```

## Pièges courants

- Livrer un vendredi soir sans plan de retour.
- Confondre fusionné et livré.

## À retenir

- Livrer, c'est mettre entre les mains des utilisateurs.
- De petits lots se livrent plus sûrement.
