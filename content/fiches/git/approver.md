---
mot: "APPROVER"
titre: "Approbateur"
niveau: 2
voir_aussi: [DISMISS, REPORTER]
docs:
  - titre: "Documentation GitLab – Approbateur"
    url: https://docs.gitlab.com/user/project/merge_requests/approvals/
defis:
  - affirmation: "L'auteur peut toujours approuver sa propre demande GitHub."
    reponse: faux
    explication: "GitHub ne le permet pas."
    phrase: "Approuver sans lire."
  - affirmation: "Une approbation peut devenir caduque."
    reponse: vrai
    explication: "Son accord peut être exigé."
    phrase: "Son accord peut être exigé."
---

## Définition

Un **approbateur** est une personne dont l'**accord** compte pour fusionner.

## Analogie

Le second signataire d'un chèque.

## En pratique

```bash
gh pr review 12 --approve
glab mr approve 12
```

## Pièges courants

- Approuver sans lire.
- Désigner une seule personne pour tout.

## À retenir

- Son accord peut être exigé.
- Une règle en fixe le nombre.
