---
mot: "PAGINATE"
titre: "Pagination"
niveau: 3
voir_aussi: [FOLLOW, TYPES]
docs:
  - titre: "Documentation GitHub – Pagination"
    url: https://cli.github.com/manual/gh_api
defis:
  - affirmation: "Une requête renvoie toujours tous les éléments."
    reponse: faux
    explication: "Elle renvoie une page."
    phrase: "Croire la première page complète."
  - affirmation: "`git -p` passe par le pager."
    reponse: vrai
    explication: "Les API limitent chaque page."
    phrase: "Les API limitent chaque page."
---

## Définition

**Paginate** **enchaîne les pages** d'un résultat.

## Analogie

Tourner toutes les pages d'un annuaire.

## En pratique

```bash
gh api --paginate repos/git/git/tags
```

## Pièges courants

- Croire la première page complète.
- Épuiser son quota de requêtes.

## À retenir

- Les API limitent chaque page.
- `per_page` en règle la taille.
