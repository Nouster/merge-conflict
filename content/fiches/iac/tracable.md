---
mot: TRACABLE
titre: Changement traçable
niveau: 1
voir_aussi: [VERSIONNER, RELECTURE, CLICKOPS]
docs:
  - titre: Documentation de Git – git log
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "Un changement fait dans la console web est aussi traçable qu'un commit."
    reponse: faux
    explication: "On ne sait ni pourquoi ni comment le refaire."
    phrase: "Écrire des messages de commit vides comme « fix » : on sait qui, mais pas pourquoi."
  - affirmation: "Avec Git, on sait qui a changé quoi, quand et pourquoi."
    reponse: vrai
    explication: "Le message de commit l'explique."
    phrase: "Git donne cet historique à l'infrastructure."
---

## Définition

Un changement est **traçable** quand on retrouve **qui** l'a fait, **quand** et **pourquoi**. En versionnant l'infrastructure dans Git, chaque modification a un auteur, une date et un message.

## Analogie

Le carnet d'entretien d'une voiture : chaque intervention est notée et signée.

## En pratique

```bash
git log --oneline -- reseau.tf
```

## Pièges courants

- Écrire des messages de commit vides comme « fix » : on sait qui, mais pas pourquoi.
- Croire que les journaux du fournisseur suffisent : ils disent quoi, rarement pourquoi.

## À retenir

- Traçable : on sait qui, quand et pourquoi.
- Git donne cet historique à l'infrastructure.
