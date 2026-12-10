---
mot: UPTIME
titre: Uptime (disponibilité)
niveau: 3
voir_aussi: [SLA, SLO, BUDGET]
docs:
  - titre: Google SRE Book – Embracing Risk
    url: https://sre.google/sre-book/embracing-risk/
defis:
  - affirmation: "99,9 % et 99,99 % d'uptime, c'est presque pareil."
    reponse: faux
    explication: "8 h 45 contre 52 minutes d'arrêt par an."
    phrase: "99,9 % : environ 8 h 45 d'arrêt par an ; 99,99 % : environ 52 minutes."
  - affirmation: "Chaque « neuf » de plus coûte beaucoup plus cher."
    reponse: vrai
    explication: "Redondance, astreinte, tests."
    phrase: "Chaque « neuf » de plus coûte beaucoup plus cher."
---

## Définition

L'**uptime** est la **part du temps** pendant laquelle un service est **disponible**, en pourcentage. 99,9 % autorise environ 8 h 45 d'arrêt par an ; 99,99 %, environ 52 minutes.

## Analogie

Les jours d'ouverture d'un magasin sur l'année.

## En pratique

```bash
uptime            # depuis quand la machine tourne
echo "365 * 24 * 60 * 0.001" | bc     # minutes d'arrêt par an à 99,9 %
```

## Pièges courants

- Promettre 99,99 % sans les moyens de le tenir.
- Mesurer l'uptime des serveurs au lieu de ce que vivent les clients.

## À retenir

- 99,9 % : environ 8 h 45 d'arrêt par an ; 99,99 % : environ 52 minutes.
- Chaque « neuf » de plus coûte beaucoup plus cher.
