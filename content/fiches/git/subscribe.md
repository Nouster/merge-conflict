---
mot: "SUBSCRIBE"
titre: "S'abonner"
niveau: 1
voir_aussi: ["WATCH", "MUTE"]
docs:
  - titre: "Documentation GitHub – S'abonner"
    url: https://docs.github.com/en/get-started/learning-about-github/github-glossary
defis:
  - affirmation: "Un abonnement donne le droit d'écrire."
    reponse: faux
    explication: "Il n'envoie que des avis."
    phrase: "S'abonner à tout."
  - affirmation: "Être mentionné abonne au fil."
    reponse: vrai
    explication: "S'abonner signale les nouveautés."
    phrase: "S'abonner signale les nouveautés."
---

## Définition

**Subscribe** **abonne** à un fil : chaque nouveauté te sera signalée.

## Analogie

Suivre un colis.

## En pratique

```bash
gh api -X PUT repos/ada/projet/subscription -F subscribed=true
```

## Pièges courants

- S'abonner à tout.
- Oublier qu'un commentaire abonne.

## À retenir

- S'abonner signale les nouveautés.
- On peut se désabonner.
