---
mot: "ORGANISATION"
titre: "Organisation GitHub"
niveau: 1
voir_aussi: ["EQUIPE", "MEMBRE", "GROUPE"]
docs:
  - titre: "Documentation GitHub – Organisation GitHub"
    url: https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/about-organizations
defis:
  - affirmation: "On se connecte à GitHub avec le mot de passe de l'organisation."
    reponse: faux
    explication: "Chacun utilise son propre compte."
    phrase: "Mettre les dépôts d'une entreprise sur un compte personnel."
  - affirmation: "Une organisation peut contenir des équipes."
    reponse: vrai
    explication: "Les dépôts appartiennent à l'organisation."
    phrase: "Les dépôts appartiennent à l'organisation."
---

## Définition

Une **organisation** GitHub est un **compte partagé** par plusieurs personnes, propriétaire des dépôts d'une entreprise ou d'un projet.

## Analogie

Le compte d'une association, géré par plusieurs bénévoles.

## En pratique

```bash
gh repo create acme/site --private
gh api orgs/acme
```

## Pièges courants

- Mettre les dépôts d'une entreprise sur un compte personnel.
- Laisser une seule personne avec tous les droits.

## À retenir

- Les dépôts appartiennent à l'organisation.
- Les droits se donnent par équipes.
