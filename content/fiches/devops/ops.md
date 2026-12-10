---
mot: OPS
titre: Ops (exploitation)
niveau: 1
voir_aussi: [DEVOPS, MUR, EMPATHIE]
docs:
  - titre: Atlassian – What is DevOps?
    url: https://www.atlassian.com/devops
defis:
  - affirmation: "Les ops écrivent les fonctionnalités de l'appli."
    reponse: faux
    explication: "Ils la font tourner : serveurs, réseau, astreinte."
    phrase: "Ils font tourner l'appli : serveurs, réseau, sauvegardes, astreinte."
  - affirmation: "Le mot DevOps colle « Dev » et « Ops »."
    reponse: vrai
    explication: "Les deux métiers réunis."
    phrase: "Le mot DevOps colle « Dev » et « Ops »."
---

## Définition

Les **ops** (operations, exploitation) **font tourner l'appli** en production : serveurs, réseau, sauvegardes, surveillance, astreinte. Leur priorité historique est la **stabilité**.

## Analogie

L'équipe technique d'un théâtre : les acteurs jouent, eux font que la scène tienne.

## En pratique

```bash
systemctl status boutique      # le quotidien des ops
df -h                          # reste-t-il de la place sur le disque ?
```

## Pièges courants

- Les tenir à l'écart des décisions techniques jusqu'au jour de la mise en ligne.
- Croire qu'avec le cloud, il n'y a plus de travail d'exploitation.

## À retenir

- Ils font tourner l'appli : serveurs, réseau, sauvegardes, astreinte.
- Le mot DevOps colle « Dev » et « Ops ».
