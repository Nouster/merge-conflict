---
mot: "THREAD"
titre: "Fil de discussion"
niveau: 1
voir_aussi: ["COMMENT", "RESOLVE"]
docs:
  - titre: "Documentation GitLab – Fil de discussion"
    url: https://docs.gitlab.com/user/discussions/
defis:
  - affirmation: "Un thread est une branche Git."
    reponse: faux
    explication: "C'est une conversation."
    phrase: "Ouvrir un nouveau fil au lieu de répondre."
  - affirmation: "Il suit la ligne commentée."
    reponse: vrai
    explication: "Un fil regroupe les réponses."
    phrase: "Un fil regroupe les réponses."
---

## Définition

Un **thread** est un **fil de commentaires** attaché à un point précis, souvent une ligne.

## Analogie

Une conversation sous une note collée.

## En pratique

```bash
gh pr view 8 --comments
```

## Pièges courants

- Ouvrir un nouveau fil au lieu de répondre.
- Résoudre sans répondre.

## À retenir

- Un fil regroupe les réponses.
- Il se marque résolu.
