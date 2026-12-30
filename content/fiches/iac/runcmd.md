---
mot: RUNCMD
titre: runcmd
niveau: 2
voir_aussi: [USERDATA]
docs:
  - titre: Documentation de cloud-init – Modules
    url: https://docs.cloud-init.io/en/latest/reference/modules.html
defis:
  - affirmation: "`runcmd` se rejoue à chaque redémarrage."
    reponse: faux
    explication: "Par défaut elle ne s'exécute qu'une fois par instance."
    phrase: "Croire que les commandes reviennent à chaque redémarrage : elles ne passent qu'au premier."
  - affirmation: "`runcmd` s'écrit dans un fichier `#cloud-config`."
    reponse: vrai
    explication: "C'est une clé de cloud-init."
    phrase: "Premier démarrage seulement."
---

## Définition

**`runcmd`** est une clé `#cloud-config` qui liste des **commandes lancées au premier démarrage** d'une instance, une fois le système presque prêt.

## Analogie

La liste des choses à faire le jour de l'emménagement, pas chaque matin.

## En pratique

```yaml
#cloud-config
packages: [nginx]
runcmd:
  - systemctl enable --now nginx   # une seule fois
```

## Pièges courants

- Croire que les commandes reviennent à chaque redémarrage : elles ne passent qu'au premier.
- La confondre avec `bootcmd`, qui s'exécute tôt et à chaque démarrage.

## À retenir

- Premier démarrage seulement.
- Exécutée tard, après le réseau.
