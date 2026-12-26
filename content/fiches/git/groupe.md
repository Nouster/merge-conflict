---
mot: "GROUPE"
titre: "Groupe GitLab"
niveau: 1
voir_aussi: ["PROJET", "EQUIPE", "MEMBRE"]
docs:
  - titre: "Documentation GitLab – Groupe GitLab"
    url: https://docs.gitlab.com/user/group/
defis:
  - affirmation: "Un groupe GitLab ne peut contenir qu'un projet."
    reponse: faux
    explication: "Il en contient plusieurs."
    phrase: "Donner des droits projet par projet alors qu'un groupe suffit."
  - affirmation: "Les membres d'un groupe héritent aux projets."
    reponse: vrai
    explication: "Les droits d'un groupe descendent vers ses projets."
    phrase: "Les droits d'un groupe descendent vers ses projets."
---

## Définition

Un **groupe** GitLab rassemble des **projets et des membres** gérés d'un seul endroit.

## Analogie

Un classeur qui réunit plusieurs dossiers et la liste de ceux qui y ont accès.

## En pratique

```bash
glab repo clone groupe/projet
git clone https://gitlab.com/groupe/sous-groupe/projet.git
```

## Pièges courants

- Donner des droits projet par projet alors qu'un groupe suffit.
- Confondre un groupe GitLab avec une équipe GitHub.

## À retenir

- Les droits d'un groupe descendent vers ses projets.
- Un groupe peut contenir des sous-groupes.
