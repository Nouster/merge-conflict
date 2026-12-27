---
mot: "ORG"
titre: "Organisation"
niveau: 2
voir_aussi: [TEAM, ROLE]
docs:
  - titre: "Documentation GitHub – Organisation"
    url: https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/about-organizations
defis:
  - affirmation: "Une organisation n'a qu'un seul membre possible."
    reponse: faux
    explication: "Elle en réunit plusieurs."
    phrase: "Créer les dépôts d'équipe sur un compte personnel."
  - affirmation: "`gh org list` affiche les tiennes."
    reponse: vrai
    explication: "Les dépôts y appartiennent au groupe."
    phrase: "Les dépôts y appartiennent au groupe."
---

## Définition

Une **organisation** est un **compte partagé** pour les dépôts d'un groupe.

## Analogie

Les bureaux communs d'une entreprise.

## En pratique

```bash
gh repo list exemple
gh org list
```

## Pièges courants

- Créer les dépôts d'équipe sur un compte personnel.
- Donner les droits d'administration à tous.

## À retenir

- Les dépôts y appartiennent au groupe.
- Des équipes gèrent les droits.
