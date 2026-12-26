---
mot: "MUTE"
titre: "Mettre en sourdine"
niveau: 1
voir_aussi: ["INBOX", "SUBSCRIBE"]
docs:
  - titre: "Documentation GitHub – Mettre en sourdine"
    url: https://docs.github.com/en/get-started/learning-about-github/github-glossary
defis:
  - affirmation: "Mute supprime le ticket."
    reponse: faux
    explication: "Il ne fait que couper les avis."
    phrase: "Couper des notifications qui demandent une action."
  - affirmation: "On se désabonne fil par fil."
    reponse: vrai
    explication: "Mute coupe les avis."
    phrase: "Mute coupe les avis."
---

## Définition

**Mute** **coupe les notifications** d'un fil ou d'un dépôt sans le quitter.

## Analogie

Le bouton sourdine d'un groupe de discussion.

## En pratique

```bash
gh api -X DELETE repos/ada/projet/subscription
```

## Pièges courants

- Couper des notifications qui demandent une action.
- Confondre mute et quitter le projet.

## À retenir

- Mute coupe les avis.
- On peut réactiver plus tard.
