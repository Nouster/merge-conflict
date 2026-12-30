---
mot: REVIEW
titre: "Revue de code"
niveau: 1
voir_aussi: [CODE, QUALITY, TEST, FIX]
docs:
  - titre: "GitHub – Revues de pull request"
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews
defis:
  - affirmation: "Les tests font partie de ce qu'on relit."
    reponse: vrai
    explication: "Un mauvais test ne protège rien."
    phrase: "Relire le code et ses tests."
  - affirmation: "Une revue porte sur la personne qui a écrit le code."
    reponse: faux
    explication: "Elle porte sur le code."
    phrase: "Critiquer la personne au lieu du code."
---

## Définition

La revue est **la relecture d'un changement par un collègue** avant qu'il soit fusionné. Elle repère les oublis et partage la connaissance du code.

## Analogie

Faire relire une lettre importante avant de la poster.

## En pratique

```text
Avant d'approuver :
  [ ] un test couvre le changement
  [ ] le test peut vraiment échouer
  [ ] les noms sont clairs
  [ ] la CI est verte
```

## Pièges courants

- Approuver sans lire les tests.
- Critiquer la personne au lieu du code.

## À retenir

- Relire le code et ses tests.
- Commenter le code, pas la personne.
