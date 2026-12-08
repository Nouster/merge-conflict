---
mot: POSTMORTEM
titre: Postmortem
niveau: 3
voir_aussi: [ALERTE, ROLLBACK, CHAOS]
docs:
  - titre: Google SRE Book – Postmortem Culture
    url: https://sre.google/sre-book/postmortem-culture/
defis:
  - affirmation: "Un postmortem se fait sans chercher de coupable."
    reponse: vrai
    explication: "Sinon, personne n'ose raconter ce qui s'est passé."
    phrase: "Sans coupable."
  - affirmation: "Un postmortem se termine quand le document est écrit."
    reponse: faux
    explication: "Les actions doivent être suivies jusqu'au bout."
    phrase: "Des actions suivies jusqu'au bout."
---

## Définition

Un **postmortem** est le **rapport écrit après un incident** : chronologie, impact, causes, et **actions** pour que cela ne se reproduise pas. Il est **sans coupable** (*blameless*) : on cherche ce qui a permis l'erreur, pas qui l'a faite.

## Analogie

Le rapport du bureau d'enquêtes après un incident d'avion : il ne cherche pas à punir le pilote, mais à changer les procédures.

## En pratique

```bash
mkdir -p incidents
# incidents/2026-12-08-paiement.md, écrit à froid le lendemain :
#   Chronologie : 10:02 déploiement v1.4.1, 10:05 alerte, 10:16 rollback
#   Impact : paiements refusés pendant 14 minutes
#   Cause : délai d'attente du service de paiement divisé par 10
#   Actions : test de charge en recette, alerte plus tôt
git add incidents/ && git commit -m "docs: postmortem incident paiement"
```

## Pièges courants

- Chercher un coupable : la fois suivante, personne n'ose raconter ce qui s'est passé.
- Écrire des actions que personne ne suit : le même incident revient.

## À retenir

- Chronologie, causes, actions.
- Sans coupable.
- Des actions suivies jusqu'au bout.
