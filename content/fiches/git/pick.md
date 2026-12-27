---
mot: "PICK"
titre: "pick"
niveau: 3
voir_aussi: [DROP, FIXUP]
docs:
  - titre: "Documentation Git – pick"
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "La liste du rebase se lit du plus récent au plus ancien."
    reponse: faux
    explication: "Du plus ancien au plus récent."
    phrase: "Réordonner des commits dépendants."
  - affirmation: "On remplace pick par un autre verbe."
    reponse: vrai
    explication: "L'ordre des lignes est l'ordre rejoué."
    phrase: "L'ordre des lignes est l'ordre rejoué."
---

## Définition

**`pick`** **garde un commit tel quel** dans la liste d'un rebase interactif.

## Analogie

Cocher « à conserver ».

## En pratique

```bash
git rebase -i HEAD~3
```

## Pièges courants

- Réordonner des commits dépendants.
- Effacer une ligne sans le vouloir.

## À retenir

- L'ordre des lignes est l'ordre rejoué.
- Retirer la ligne retire le commit.
