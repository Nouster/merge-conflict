---
mot: SLO
titre: SLO (Service Level Objective)
niveau: 3
voir_aussi: [ALERTE, MONITORING, OBSERVABILITE]
docs:
  - titre: Google SRE Book – Service Level Objectives
    url: https://sre.google/sre-book/service-level-objectives/
defis:
  - affirmation: "Un bon SLO vise 100 % de disponibilité."
    reponse: faux
    explication: "Impossible, et chaque nouveauté devient interdite."
    phrase: "Jamais 100 %."
  - affirmation: "Le SLA est toujours plus souple que le SLO."
    reponse: vrai
    explication: "C'est l'engagement contractuel, avec pénalités."
    phrase: "Le confondre avec le SLA, l'engagement contractuel avec pénalités, toujours plus souple que le SLO."
---

## Définition

Un **SLO** est un **objectif chiffré** de qualité de service, mesuré sur une période : « 99,9 % des requêtes réussissent en moins de 300 ms sur 30 jours ». L'écart toléré forme le **budget d'erreur** : tant qu'il en reste, on peut livrer et prendre des risques.

## Analogie

Le contrat d'un livreur : « 99 colis sur 100 à l'heure ». Un retard isolé n'est pas un drame ; dix dans la semaine, on ralentit les nouveautés pour réparer.

## En pratique

```yaml
slo:
  nom: disponibilite-api
  objectif: 99.9          # % de requêtes réussies
  fenetre: 30d            # budget : environ 43 minutes de panne par mois
  indicateur: http_requests_total{code!~"5.."} / http_requests_total
```

## Pièges courants

- Viser 100 % : impossible, et chaque nouveauté devient interdite.
- Le confondre avec le SLA, l'engagement contractuel avec pénalités, toujours plus souple que le SLO.

## À retenir

- Un objectif chiffré sur une période.
- Le reste forme le budget d'erreur.
- Jamais 100 %.
