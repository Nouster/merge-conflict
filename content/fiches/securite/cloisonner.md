---
mot: CLOISONNER
titre: Cloisonnement
niveau: 2
voir_aussi: [MOINDRE, TENANT, ROLE]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Un seul compte administrateur pour tous les serveurs simplifie la sécurité."
    reponse: faux
    explication: "Il les expose tous d'un coup."
    phrase: "Cloisonner limite ce qu'un attaquant atteint après une brèche."
  - affirmation: "Cloisonner limite ce qu'un attaquant atteint après une première brèche."
    reponse: vrai
    explication: "Il reste coincé dans un compartiment."
    phrase: "Un seul compte pour tout expose tout d'un coup."
---

## Définition

**Cloisonner**, c'est **séparer** réseaux, comptes, données et droits pour qu'une brèche dans une partie ne donne **pas accès au reste**. Un compte par usage, un réseau pour l'administration, une base par client sensible : l'attaquant reste coincé là où il est entré.

## Analogie

Les compartiments étanches d'un navire : une voie d'eau ne coule pas tout le bateau.

## En pratique

```yaml
# docker-compose : la base n'est joignable que par l'application
services:
  web:
    networks: [public, interne]
  base:
    networks: [interne]
networks:
  public: {}
  interne:
    internal: true
```

## Pièges courants

- Utiliser le même compte de service pour toutes les applications.
- Mettre les postes de travail et les serveurs d'administration sur le même réseau.

## À retenir

- Cloisonner limite ce qu'un attaquant atteint après une brèche.
- Un seul compte pour tout expose tout d'un coup.
