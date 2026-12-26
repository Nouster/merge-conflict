---
mot: "RESOLVE"
titre: "Résoudre une conversation"
niveau: 1
voir_aussi: ["THREAD", "REVIEW"]
docs:
  - titre: "Documentation GitLab – Résoudre une conversation"
    url: https://docs.gitlab.com/user/discussions/
defis:
  - affirmation: "Résoudre supprime les commentaires."
    reponse: faux
    explication: "Ils sont seulement repliés."
    phrase: "Résoudre un fil sans avoir traité la remarque."
  - affirmation: "On peut exiger des fils résolus avant de fusionner."
    reponse: vrai
    explication: "On résout quand le point est traité."
    phrase: "On résout quand le point est traité."
---

## Définition

**Resolve** **marque une conversation de relecture comme réglée**.

## Analogie

Cocher un point en fin de réunion.

## En pratique

```bash
git add fichier.txt
gh pr view 8 --comments
```

## Pièges courants

- Résoudre un fil sans avoir traité la remarque.
- Laisser tous les fils ouverts.

## À retenir

- On résout quand le point est traité.
- Un fil résolu reste lisible.
