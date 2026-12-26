---
mot: "DISCUSSION"
titre: "GitHub Discussions"
niveau: 1
voir_aussi: ["ISSUE"]
docs:
  - titre: "Documentation GitHub – GitHub Discussions"
    url: https://docs.github.com/en/discussions/collaborating-with-your-community-using-discussions/about-discussions
defis:
  - affirmation: "Une discussion ferme un ticket à la fusion."
    reponse: faux
    explication: "Elle n'est pas une tâche."
    phrase: "Ouvrir un ticket pour une simple question quand les discussions existent."
  - affirmation: "Une réponse peut être marquée comme acceptée."
    reponse: vrai
    explication: "Discussion pour parler, ticket pour agir."
    phrase: "Discussion pour parler, ticket pour agir."
---

## Définition

Une **discussion** est un espace d'**échange ouvert** d'un dépôt GitHub, pour les questions et idées qui ne sont pas encore des tâches.

## Analogie

Le café de l'équipe, à côté de la liste des choses à faire.

## En pratique

```bash
gh repo edit --enable-discussions
gh repo view --web
```

## Pièges courants

- Ouvrir un ticket pour une simple question quand les discussions existent.
- Laisser une idée mûrie dans une discussion sans créer le ticket.

## À retenir

- Discussion pour parler, ticket pour agir.
- Elle s'active dans les réglages du dépôt.
