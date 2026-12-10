---
mot: REVIEWER
titre: Relecteur
niveau: 2
voir_aussi: [MENTION, DRAFT, CHECKS, PROTECTION]
docs:
  - titre: GitHub – Revue d'une pull request
    url: https://docs.github.com/fr/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews
defis:
  - affirmation: "Le relecteur doit être l'auteur de la PR."
    reponse: faux
    explication: "C'est une autre personne : une revue vaut par le regard extérieur."
    phrase: "Relire une PR de 2 000 lignes : la revue devient superficielle, il faut des PR courtes."
  - affirmation: "Un relecteur peut approuver, commenter ou demander des changements."
    reponse: vrai
    explication: "Ce sont les trois verdicts d'une revue."
    phrase: "PR courte, revue utile."
---

## Définition

Le **relecteur** (*reviewer*) est la personne qui **lit une pull request** et donne son avis : elle **approuve**, **commente** ou **demande des changements**. Une PR peut avoir besoin d'une ou plusieurs approbations avant la fusion.

## Analogie

Le correcteur d'un journal : il ne réécrit pas l'article, il signale ce qui cloche.

## En pratique

```bash
gh pr create --title "Ajoute le panier" --reviewer marie
gh pr review 42 --approve
```

## Pièges courants

- Relire une PR de 2 000 lignes : la revue devient superficielle, il faut des PR courtes.
- Se contenter de « LGTM » sans lire : la revue ne sert plus à rien.

## À retenir

- Approuver, commenter ou demander des changements.
- PR courte, revue utile.
