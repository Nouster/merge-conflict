---
mot: DEVOPS
titre: DevOps
niveau: 1
voir_aussi: [PIPELINE, INTEGRATION, DEPLOIEMENT]
docs:
  - titre: Atlassian – Qu'est-ce que DevOps ?
    url: https://www.atlassian.com/fr/devops
defis:
  - affirmation: "DevOps est une façon de travailler, pas un poste ni un outil."
    reponse: vrai
    explication: "Dev et ops travaillent ensemble."
    phrase: "Croire que c'est un poste ou un outil : c'est une façon de travailler."
  - affirmation: "Renommer l'équipe d'exploitation « équipe DevOps » suffit à faire du DevOps."
    reponse: faux
    explication: "Sans rien changer d'autre, rien ne change."
    phrase: "Renommer l'équipe d'exploitation « équipe DevOps » sans rien changer d'autre."
---

## Définition

**DevOps** est une culture qui **rapproche le développement et l'exploitation** : les mêmes équipes écrivent, livrent et surveillent le code, avec beaucoup d'automatisation, pour livrer plus souvent et plus sûrement.

## Analogie

Une cuisine où les cuisiniers goûtent aussi en salle ce qu'ils servent, au lieu de passer les assiettes par une trappe.

## En pratique

```bash
git push          # le développeur pousse…
# …la pipeline teste et déploie toute seule,
# et la même équipe reçoit l'alerte si la prod souffre
```

## Pièges courants

- Croire que c'est un poste ou un outil : c'est une façon de travailler.
- Renommer l'équipe d'exploitation « équipe DevOps » sans rien changer d'autre.

## À retenir

- Dev et ops travaillent ensemble.
- Automatiser pour livrer souvent.
