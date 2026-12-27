---
mot: COMMIT
titre: "Commit"
niveau: 1
voir_aussi: [BUILD, EVENT, LOG]
docs:
  - titre: "Documentation Git – Commit"
    url: https://git-scm.com/docs/git-commit
defis:
  - affirmation: "Un commit reste local tant qu'il n'est pas poussé."
    reponse: vrai
    explication: "C'est l'unité de l'historique."
    phrase: "Instantané daté du projet."
  - affirmation: "`git commit` envoie le travail au serveur."
    reponse: faux
    explication: "Un message « update » n'apprend rien."
    phrase: "Un commit n'envoie rien au serveur : il reste local jusqu'au push."
---

## Définition

Un **commit** enregistre un état du projet avec son auteur et son message. C'est l'unité de l'historique.

## Analogie

Une photo datée et légendée du projet.

## En pratique

```bash
git add app.js
git commit -m "fix: total du panier"
```

## Pièges courants

- Un commit n'envoie rien au serveur : il reste local jusqu'au push.
- Un message « update » n'apprend rien.

## À retenir

- Instantané daté du projet.
- Local tant qu'il n'est pas poussé.
