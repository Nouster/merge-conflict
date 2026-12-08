---
mot: PULLREQUEST
titre: Pull request
niveau: 3
voir_aussi: [MERGE, FORK, SQUASH, REBASE]
docs:
  - titre: GitHub Docs – About pull requests
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
defis:
  - affirmation: "Une pull request énorme est difficile à relire sérieusement."
    reponse: vrai
    explication: "Mieux vaut une petite PR liée à un ticket."
    phrase: "Ouvrir une pull request énorme : personne ne peut la relire sérieusement."
  - affirmation: "On peut fusionner une pull request avec une CI rouge si la revue est bonne."
    reponse: faux
    explication: "On fusionne au vert, après approbation."
    phrase: "On fusionne au vert, après approbation."
---

## Définition

Une **pull request** (ou *merge request* sur GitLab) propose de fusionner une branche dans une autre. Elle réunit le diff, la discussion, la **revue de code** et le résultat de la **CI**. On fusionne quand les relecteurs ont approuvé et que les vérifications sont au vert : c'est le cœur du travail en équipe.

## Analogie

Proposer une modification au règlement d'une association : le texte est mis en discussion, relu, amendé, puis voté avant d'être adopté.

## En pratique

```bash
git switch -c feat/22-fiche-panneau
git push -u origin feat/22-fiche-panneau
gh pr create --base develop --title "feat(fiches): panneau" --body "Closes #22"
gh pr checks                       # état de la CI
gh pr merge --merge                # une fois approuvée et au vert
```

## Pièges courants

- Ouvrir une pull request énorme : personne ne peut la relire sérieusement.
- Fusionner avec une CI rouge.
- Ne pas lier le ticket : on perd le pourquoi du changement.

## À retenir

- Proposition de fusion + revue + CI.
- Petite, liée à un ticket.
- On fusionne au vert, après approbation.
