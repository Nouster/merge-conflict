---
mot: COAUTHOR
titre: Co-auteur
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Co-auteur
  url: https://docs.github.com/en/pull-requests/committing-changes-to-your-project/creating-and-editing-commits/creating-a-commit-with-multiple-authors
defis:
- affirmation: La ligne Co-authored-by placée en fin de message crédite une seconde personne.
  reponse: vrai
  explication: La mention va à la fin du message.
  phrase: La mention va à la fin du message
- affirmation: La ligne Co-authored-by fonctionne aussi dans le sujet du commit.
  reponse: faux
  explication: Elle doit être en fin de message, après une ligne vide.
  phrase: 'Coller la mention au sujet : elle doit être en fin de message, après une ligne vide.'
---

## Définition

Un co-auteur est **crédité sur un commit en plus de son auteur**, par une ligne en fin de message. Cela rend visible le travail en binôme.

## Analogie

Les deux signatures au bas d'une recette mise au point à quatre mains.

## En pratique

```bash
# une ligne vide puis la mention
git commit -m "Ajoute le panier" -m "Co-authored-by: Ana <ana@exemple.org>"
git log -1
```

## Pièges courants

- Coller la mention au sujet : elle doit être en fin de message, après une ligne vide.
- Mettre une adresse inconnue de GitHub : le co-auteur n'est alors pas relié à son compte.

## À retenir

- La mention va à la fin du message
- L'adresse doit être liée au compte
