---
mot: RELECTURE
titre: Relecture d'un changement
niveau: 1
voir_aussi: [TRACABLE, VERSIONNER, PLAN]
docs:
  - titre: GitHub – À propos des revues de pull request
    url: https://docs.github.com/fr/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews
defis:
  - affirmation: "La relecture ne sert à rien si les tests passent."
    reponse: faux
    explication: "Un humain voit ce qu'un test ne voit pas."
    phrase: "Approuver sans lire le plan : une suppression peut passer inaperçue."
  - affirmation: "On relit le code et le plan des changements avant d'appliquer."
    reponse: vrai
    explication: "Le plan montre l'effet réel."
    phrase: "On relit le code et le plan."
---

## Définition

La **relecture** consiste à faire lire un changement par un **pair** avant de l'appliquer, en général dans une pull request. Pour l'infrastructure, on relit le code **et** le plan, qui montre ce qui sera créé, modifié ou détruit.

## Analogie

Faire relire un contrat avant de le signer.

## En pratique

```bash
terraform plan -out=tfplan
terraform show -no-color tfplan > plan.txt
```

## Pièges courants

- Approuver sans lire le plan : une suppression peut passer inaperçue.
- Faire des changements énormes : personne ne les relit vraiment.

## À retenir

- Un pair relit avant d'appliquer.
- On relit le code et le plan.
