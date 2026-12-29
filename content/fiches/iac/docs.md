---
mot: DOCS
titre: DOCS
niveau: 1
voir_aussi: []
docs:
- titre: terraform-docs.io
  url: https://terraform-docs.io/
defis:
- affirmation: Décrire entrées et sorties.
  reponse: vrai
  explication: La documentation d'un module décrit ses variables, sorties et exemples.
  phrase: Décrire entrées et sorties.
- affirmation: 'Bonne idée : la rédiger à la main.'
  reponse: faux
  explication: Elle diverge vite des variables réelles.
  phrase: 'La rédiger à la main : elle diverge vite des variables réelles.'
---

## Définition

La **documentation** d'un module décrit ses variables, sorties et exemples. On peut la générer depuis le code.

## Analogie

La notice livrée avec le meuble.

## En pratique

```bash
terraform-docs markdown . > README.md # générée depuis le code
```

## Pièges courants

- La rédiger à la main : elle diverge vite des variables réelles.
- Oublier `description` sur une variable : la doc générée reste muette.

## À retenir

- Décrire entrées et sorties.
- La générer depuis le code.
