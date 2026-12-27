---
mot: "ASSIGN"
titre: "Attribuer"
niveau: 3
voir_aussi: [BOARD, ONLY]
docs:
  - titre: "Documentation GitLab – Attribuer"
    url: https://docs.gitlab.com/user/project/quick_actions/
defis:
  - affirmation: "Attribuer un ticket le ferme."
    reponse: faux
    explication: "Il reste ouvert."
    phrase: "Attribuer à toute l'équipe."
  - affirmation: "`/assign` le fait en commentaire."
    reponse: vrai
    explication: "Un responsable clair avance mieux."
    phrase: "Un responsable clair avance mieux."
---

## Définition

**Assign** **désigne qui s'occupe** d'un ticket ou d'une demande.

## Analogie

Mettre un nom sur le dossier.

## En pratique

```bash
gh issue edit 3 --add-assignee @me
```

## Pièges courants

- Attribuer à toute l'équipe.
- Garder des tickets attribués qu'on a lâchés.

## À retenir

- Un responsable clair avance mieux.
- On peut se l'attribuer.
