---
mot: "REACTION"
titre: "Réaction"
niveau: 1
voir_aussi: ["EMOJI", "COMMENT"]
docs:
  - titre: "Documentation GitHub – Réaction"
    url: https://docs.github.com/en/get-started/using-github/communicating-on-github
defis:
  - affirmation: "Une réaction ferme le ticket."
    reponse: faux
    explication: "Elle ne change pas son état."
    phrase: "Attendre une réponse détaillée d'un simple 👍."
  - affirmation: "Huit réactions sont proposées."
    reponse: vrai
    explication: "Une réaction évite une notification."
    phrase: "Une réaction évite une notification."
---

## Définition

Une **réaction** est un **emoji posé sur un message** pour répondre sans écrire.

## Analogie

Un hochement de tête en réunion.

## En pratique

```bash
gh api repos/ada/projet/issues/12/reactions -f content=+1
```

## Pièges courants

- Attendre une réponse détaillée d'un simple 👍.
- Commenter « +1 » au lieu de réagir.

## À retenir

- Une réaction évite une notification.
- Elle donne un avis rapide.
