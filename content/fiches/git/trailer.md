---
mot: TRAILER
titre: Trailer
niveau: 3
voir_aussi: [MESSAGE, SIGNOFF, AUTEUR, COMMIT]
docs:
  - titre: Documentation Git – git interpret-trailers
    url: https://git-scm.com/docs/git-interpret-trailers
defis:
  - affirmation: "Un trailer est écrit n'importe où dans le message de commit."
    reponse: faux
    explication: "Il se place à la fin du message, après une ligne vide, sous la forme `Clé: valeur`."
    phrase: "Les mettre avant la ligne vide qui précède : ils ne sont plus reconnus."
  - affirmation: "`Co-authored-by` permet de nommer un second auteur."
    reponse: vrai
    explication: "GitHub l'utilise pour afficher les deux personnes sur le commit."
    phrase: "`Clé: valeur`."
---

## Définition

Un **trailer** est une **ligne « Clé: valeur » à la fin du message d'un commit** : `Co-authored-by`, `Reviewed-by`, `Signed-off-by`. Les outils (GitHub, scripts) les **lisent** pour retrouver des informations structurées.

## Analogie

Les mentions légales en bas d'une page : toujours au même endroit, toujours au même format.

## En pratique

```bash
git commit -m "Ajoute le panier" -m "Co-authored-by: Ada <ada@exemple.fr>"
git log -1 --format='%(trailers:key=Co-authored-by)'
```

## Pièges courants

- Les mettre avant la ligne vide qui précède : ils ne sont plus reconnus.
- Se tromper de casse : `co-authored-by` n'est pas toujours reconnu.

## À retenir

- À la fin du message, après une ligne vide.
- `Clé: valeur`.
