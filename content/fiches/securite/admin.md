---
mot: ADMIN
titre: "Administrateur"
niveau: 1
voir_aussi: [ROOT, USER, ROLE]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Il est préférable de travailler tous les jours en administrateur."
    reponse: faux
    explication: "Un logiciel malveillant hériterait de tous les droits."
    phrase: "On n'utilise le compte admin que pour l'administration."
  - affirmation: "Des comptes admin nominatifs permettent de savoir qui a agi."
    reponse: vrai
    explication: "Un compte partagé efface cette trace."
    phrase: "Chaque administrateur a son propre compte pour tracer les actions."
---

## Définition

Un **admin** (administrateur) dispose de **droits étendus** : installer, configurer, gérer les comptes. Plus les droits sont grands, plus une erreur ou un vol de compte coûte cher.

## Analogie

Le gardien qui a le passe-partout de l'immeuble.

## En pratique

```bash
# Voir à quels groupes appartient son compte
id   # la présence de « sudo » ou « wheel » donne des droits élevés
```

## Pièges courants

- Utiliser le compte administrateur pour lire ses courriels.
- Partager un seul compte admin entre plusieurs personnes.

## À retenir

- On n'utilise le compte admin que pour l'administration.
- Chaque administrateur a son propre compte pour tracer les actions.
