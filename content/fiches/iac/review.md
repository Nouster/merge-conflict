---
mot: REVIEW
titre: Review (relecture)
niveau: 3
voir_aussi: [RELECTURE, APPROBATION, GITOPS, AUTOMERGE]
docs:
  - titre: Documentation GitHub – Relectures de pull request
    url: https://docs.github.com/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews
defis:
  - affirmation: "Une review consiste seulement à vérifier que la CI est verte."
    reponse: faux
    explication: "Un humain lit le changement et son intention."
    phrase: "Approuver sans lire le diff parce que la CI est verte."
  - affirmation: "Une review peut demander des changements avant la fusion."
    reponse: vrai
    explication: "Le relecteur commente, approuve ou demande des corrections."
    phrase: "La review précède la fusion."
---

## Définition

Une **review** est l'**examen d'un changement** par un collègue **avant la fusion**. En GitOps, c'est le dernier regard avant le déploiement.

## Analogie

Faire relire une lettre importante avant de la poster.

## En pratique

```bash
gh pr review 42 --approve
gh pr review 42 --request-changes -b "Il manque les tags"
```

## Pièges courants

- Approuver sans lire le diff parce que la CI est verte.
- Ouvrir des changements énormes : personne ne les relit vraiment.

## À retenir

- La review précède la fusion.
- De petits changements se relisent mieux.
