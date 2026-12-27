---
mot: "AUTOMERGE"
titre: "Fusion automatique"
niveau: 2
voir_aussi: [CHECKS, APPROVER]
docs:
  - titre: "Documentation GitHub – Fusion automatique"
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/automatically-merging-a-pull-request
defis:
  - affirmation: "L'auto-merge fusionne même si la CI échoue."
    reponse: faux
    explication: "Il attend le succès des vérifications requises."
    phrase: "L'activer sans aucune vérification obligatoire."
  - affirmation: "Il faut l'activer dans le dépôt."
    reponse: vrai
    explication: "Il attend les conditions."
    phrase: "Il attend les conditions."
---

## Définition

L'**auto-merge** fusionne la demande **dès que les conditions** sont remplies.

## Analogie

La porte qui s'ouvre quand tous les voyants sont verts.

## En pratique

```bash
gh pr merge 12 --auto --squash
```

## Pièges courants

- L'activer sans aucune vérification obligatoire.
- Oublier qu'il est actif en poussant un essai.

## À retenir

- Il attend les conditions.
- Il se désactive à tout moment.
