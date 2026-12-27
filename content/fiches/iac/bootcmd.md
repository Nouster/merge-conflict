---
mot: BOOTCMD
titre: bootcmd
niveau: 2
voir_aussi: [METADATA]
docs:
  - titre: Documentation de cloud-init – Module bootcmd
    url: https://docs.cloud-init.io/en/latest/reference/modules.html#bootcmd
defis:
  - affirmation: "bootcmd ne s'exécute qu'au premier démarrage."
    reponse: faux
    explication: "Elle s'exécute à chaque démarrage ; runcmd, elle, une fois par instance."
    phrase: "La confondre avec runcmd : bootcmd rejoue à chaque boot."
  - affirmation: "bootcmd s'exécute plus tôt que runcmd."
    reponse: vrai
    explication: "Elle est prévue pour ce qui doit précéder le reste de la configuration."
    phrase: "bootcmd passe tôt dans le démarrage."
---

## Définition

**`bootcmd`** est la clé cloud-init des **commandes lancées très tôt, à chaque démarrage**. `runcmd` s'exécute plus tard, et une seule fois par instance.

## Analogie

Vérifier le courant avant d'ouvrir la boutique, chaque matin.

## En pratique

```yaml
#cloud-config
bootcmd:
  - echo "10.0.0.5 depot" > /etc/depot.hosts   # à chaque boot
```

## Pièges courants

- La confondre avec runcmd : bootcmd rejoue à chaque boot.
- Y lancer une installation longue : elle rejouerait à chaque boot.

## À retenir

- bootcmd passe tôt dans le démarrage.
- Ses commandes doivent supporter la répétition.
