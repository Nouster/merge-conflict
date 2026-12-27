---
mot: RTO
titre: "RTO"
niveau: 3
voir_aussi: [DRILL, TRIAGE, MTTR]
docs:
  - titre: "docs.aws.amazon.com – RTO"
    url: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html
defis:
  - affirmation: "Le RTO borne le temps d'arrêt."
    reponse: vrai
    explication: "Le **RTO** est le temps maximal acceptable pour remettre le service après un sinistre."
    phrase: "Temps de retour."
  - affirmation: "RTO et RPO désignent la même mesure."
    reponse: faux
    explication: "Un objectif jamais testé est un souhait."
    phrase: "RTO et RPO ne mesurent pas la même chose : temps d'arrêt contre données perdues."
---

## Définition

Le **RTO** est le temps maximal acceptable pour remettre le service après un sinistre.

## Analogie

Le délai promis pour rouvrir le magasin.

## En pratique

```text
RTO : 4 h ; RPO : 15 min
```

## Pièges courants

- RTO et RPO ne mesurent pas la même chose : temps d'arrêt contre données perdues.
- Un objectif jamais testé est un souhait.

## À retenir

- Temps de retour.
- À tester.
