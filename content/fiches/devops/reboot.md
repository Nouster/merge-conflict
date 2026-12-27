---
mot: REBOOT
titre: "Redémarrage de machine"
niveau: 3
voir_aussi: [TLS, DAEMON, HEALTH]
docs:
  - titre: "Kubernetes – Redémarrage de machine"
    url: https://kubernetes.io/docs/tasks/administer-cluster/safely-drain-node/
defis:
  - affirmation: "Un redémarrage relance tout le système."
    reponse: vrai
    explication: "Un **reboot** relance tout le système, par exemple après une mise à jour du noyau."
    phrase: "Relance la machine."
  - affirmation: "Redémarrer explique la cause d'une panne."
    reponse: faux
    explication: "Les services non activés au boot ne reviennent pas."
    phrase: "Redémarrer n'explique pas la panne : noter les symptômes avant."
---

## Définition

Un **reboot** relance tout le système, par exemple après une mise à jour du noyau.

## Analogie

Éteindre et rallumer le bâtiment.

## En pratique

```bash
uptime -s   # date du dernier démarrage
```

## Pièges courants

- Redémarrer n'explique pas la panne : noter les symptômes avant.
- Les services non activés au boot ne reviennent pas.

## À retenir

- Relance la machine.
- Vider le nœud avant.
