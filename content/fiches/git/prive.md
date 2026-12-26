---
mot: "PRIVE"
titre: "Dépôt privé"
niveau: 1
voir_aussi: ["PUBLIC", "VISIBILITE"]
docs:
  - titre: "Documentation GitLab – Dépôt privé"
    url: https://docs.gitlab.com/user/public_access/
defis:
  - affirmation: "Un dépôt privé est lisible par tous."
    reponse: faux
    explication: "Seules les personnes autorisées le voient."
    phrase: "Croire qu'un secret est en sûreté dans un dépôt privé."
  - affirmation: "On change la visibilité dans les réglages."
    reponse: vrai
    explication: "Privé limite qui peut lire."
    phrase: "Privé limite qui peut lire."
---

## Définition

Un dépôt **privé** n'est visible que des **personnes autorisées**.

## Analogie

Un carnet fermé à clé, partagé avec quelques proches.

## En pratique

```bash
gh repo create demo --private
gh repo edit --visibility private
```

## Pièges courants

- Croire qu'un secret est en sûreté dans un dépôt privé.
- Rendre public un dépôt sans relire son historique.

## À retenir

- Privé limite qui peut lire.
- Les secrets ne vont pas dans Git, même en privé.
