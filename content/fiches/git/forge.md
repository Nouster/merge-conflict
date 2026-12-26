---
mot: "FORGE"
titre: "Forge logicielle"
niveau: 1
voir_aussi: ["GITHUB", "GITLAB", "HOTE"]
docs:
  - titre: "Documentation Git – Forge logicielle"
    url: https://git-scm.com/docs/gitfaq
defis:
  - affirmation: "Git et la forge sont la même chose."
    reponse: faux
    explication: "La forge est un service autour de Git."
    phrase: "Confondre Git, l'outil, avec la forge qui l'héberge."
  - affirmation: "GitLab peut être installé sur son propre serveur."
    reponse: vrai
    explication: "La forge ajoute des services autour de Git."
    phrase: "La forge ajoute des services autour de Git."
---

## Définition

Une **forge** est un site qui réunit **dépôts, tickets, relecture et documentation** d'un projet. GitHub et GitLab en sont deux.

## Analogie

Un atelier partagé avec établi, outils et tableau des tâches.

## En pratique

```bash
git remote -v
git clone https://gitlab.com/groupe/projet.git
```

## Pièges courants

- Confondre Git, l'outil, avec la forge qui l'héberge.
- Penser que les tickets sont inclus dans un clone.

## À retenir

- La forge ajoute des services autour de Git.
- Git reste utilisable sans forge.
