---
mot: PUSH
titre: "git push"
niveau: 1
voir_aussi: [STAGE, VERSION, BUILD]
docs:
  - titre: "Documentation Git – git push"
    url: https://git-scm.com/docs/git-push
defis:
  - affirmation: "`git push` envoie les commits locaux au dépôt distant."
    reponse: vrai
    explication: "Les autres peuvent alors les récupérer."
    phrase: "Local vers distant."
  - affirmation: "Forcer un push sur une branche partagée est sans risque."
    reponse: faux
    explication: "Pousser un secret le rend à considérer comme volé."
    phrase: "Un push forcé sur une branche partagée peut effacer le travail d'autrui."
---

## Définition

**git push** envoie ses commits vers le dépôt distant. Les autres peuvent alors les récupérer.

## Analogie

Poster son travail dans le dossier commun.

## En pratique

```bash
git push -u origin feat/panier
```

## Pièges courants

- Un push forcé sur une branche partagée peut effacer le travail d'autrui.
- Pousser un secret le rend à considérer comme volé.

## À retenir

- Local vers distant.
- Jamais de force sur `main`.
