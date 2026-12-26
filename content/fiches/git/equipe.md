---
mot: "EQUIPE"
titre: "Équipe GitHub"
niveau: 1
voir_aussi: ["GROUPE", "MEMBRE", "ORGANISATION"]
docs:
  - titre: "Documentation GitHub – Équipe GitHub"
    url: https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams
defis:
  - affirmation: "Une équipe GitHub peut exister sans organisation."
    reponse: faux
    explication: "Elle fait partie d'une organisation."
    phrase: "Donner les droits personne par personne au lieu d'utiliser une équipe."
  - affirmation: "On mentionne une équipe avec `@organisation/equipe`."
    reponse: vrai
    explication: "Une équipe regroupe des droits et des mentions."
    phrase: "Une équipe regroupe des droits et des mentions."
---

## Définition

Une **équipe** est un sous-ensemble de personnes d'une organisation GitHub, que l'on **mentionne** ou à qui l'on **donne des droits** en une fois.

## Analogie

Une équipe de garde qu'on appelle d'un seul numéro.

## En pratique

```bash
gh api orgs/acme/teams
echo "*.css @acme/front" > CODEOWNERS
```

## Pièges courants

- Donner les droits personne par personne au lieu d'utiliser une équipe.
- Mentionner toute une équipe pour un détail.

## À retenir

- Une équipe regroupe des droits et des mentions.
- Elle appartient à une organisation.
