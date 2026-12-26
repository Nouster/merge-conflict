---
mot: DDOS
titre: "Déni de service distribué"
niveau: 3
voir_aussi: [SHEDDING, WAF]
docs:
  - titre: "OWASP – Denial of Service"
    url: https://owasp.org/www-community/attacks/Denial_of_Service
defis:
  - affirmation: "Un déni de service distribué peut saturer la bande passante avant d'atteindre le pare-feu."
    reponse: vrai
    explication: "Le volume arrive avant que le pare-feu ne puisse filtrer."
    phrase: "Croire qu'un seul pare-feu suffit : le volume distribué peut saturer la bande passante avant lui."
  - affirmation: "Une attaque DDoS vise à voler des données."
    reponse: faux
    explication: "Elle vise la disponibilité ; le vol de données relève d'autres attaques."
    phrase: "Confondre DDoS et piratage : l'attaque vise la disponibilité, sans voler de données."
---

## Définition

Une **attaque par déni de service distribué** submerge un service avec du trafic venu de nombreuses machines, souvent un botnet, pour le rendre indisponible aux utilisateurs légitimes.

## Analogie

Une foule qui bloque l'entrée d'un magasin : aucun client ne peut plus passer, même si chacun est innocent.

## En pratique

```text
[alerte] trafic entrant bien au-dessus de la normale
[alerte] très nombreuses adresses IP sources
```

## Pièges courants

- Croire qu'un seul pare-feu suffit : le volume distribué peut saturer la bande passante avant lui.
- Confondre DDoS et piratage : l'attaque vise la disponibilité, sans voler de données.

## À retenir

- L'attaque vient de nombreuses sources, ce qui rend le blocage par IP difficile.
- Elle vise la disponibilité du service, pas le vol de données.
