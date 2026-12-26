---
mot: "CORPS"
titre: "Corps du message"
niveau: 1
voir_aussi: ["TITRE", "MESSAGE", "COMMIT"]
docs:
  - titre: "Documentation Git – Corps du message"
    url: https://git-scm.com/docs/git-commit
defis:
  - affirmation: "Le corps du message est obligatoire."
    reponse: faux
    explication: "Il est facultatif."
    phrase: "Oublier la ligne vide entre titre et corps."
  - affirmation: "Un second `-m` ajoute un corps."
    reponse: vrai
    explication: "Le corps explique le pourquoi."
    phrase: "Le corps explique le pourquoi."
---

## Définition

Le **corps** est la partie du message de commit **après la ligne vide** : il explique **pourquoi** le changement a été fait.

## Analogie

La lettre qui suit l'objet d'un courriel.

## En pratique

```bash
git commit -m "Corrige le total" -m "La remise était appliquée deux fois."
```

## Pièges courants

- Oublier la ligne vide entre titre et corps.
- Répéter dans le corps ce que le code montre déjà.

## À retenir

- Le corps explique le pourquoi.
- Une ligne vide le sépare du titre.
