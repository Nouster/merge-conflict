---
mot: LANDINGZONE
titre: Zone d'atterrissage
niveau: 3
voir_aussi: [COMPTE, SCP, GOUVERNANCE]
docs:
  - titre: AWS – Qu'est-ce qu'une landing zone
    url: https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-aws-environment/understanding-landing-zones.html
defis:
  - affirmation: "Une landing zone est un unique compte où tout le monde déploie."
    reponse: faux
    explication: "C'est un ensemble de comptes préparés."
    phrase: "Créer les comptes à la main : chacun finit configuré différemment."
  - affirmation: "Une landing zone prépare réseau, journaux et droits avant la première application."
    reponse: vrai
    explication: "Un socle commun."
    phrase: "Réseau, journaux et droits sont posés avant les applis."
---

## Définition

Une **landing zone** (zone d'atterrissage) est un **socle cloud prêt à l'emploi** : plusieurs comptes déjà organisés, réseau, journaux centralisés, droits et garde-fous posés. Chaque nouvelle équipe y « atterrit » dans un compte déjà conforme.

## Analogie

Un lotissement viabilisé : routes, eau et électricité sont là avant la première maison.

## En pratique

```bash
# Créer un compte pour une nouvelle équipe dans l'organisation
aws organizations create-account --email equipe-paie@exemple.fr --account-name paie-prod
```

## Pièges courants

- Créer les comptes à la main : chacun finit configuré différemment.
- Concevoir la zone sans les équipes qui vont l'utiliser.

## À retenir

- Un socle de comptes préparés et conformes.
- Réseau, journaux et droits sont posés avant les applis.
