---
mot: DAEMON
titre: Daemon
niveau: 1
voir_aussi: [SYSTEMD, LINUX, STARTED]
docs:
  - titre: Manuel Linux – daemon(7)
    url: https://man7.org/linux/man-pages/man7/daemon.7.html
defis:
  - affirmation: "Un daemon s'arrête quand on ferme son terminal."
    reponse: faux
    explication: "Il tourne en arrière-plan, sans terminal."
    phrase: "Confondre un daemon avec une commande lancée à la main."
  - affirmation: "sshd est un exemple de daemon."
    reponse: vrai
    explication: "Il attend les connexions en arrière-plan."
    phrase: "Un daemon travaille en coulisses."
---

## Définition

Un **daemon** est un programme qui **tourne en arrière-plan**, sans interaction, pour rendre un service.

## Analogie

Le veilleur de nuit : invisible, mais toujours à son poste.

## En pratique

```bash
systemctl status sshd
sudo systemctl enable --now nginx
```

## Pièges courants

- Confondre un daemon avec une commande lancée à la main.
- Changer sa configuration sans le recharger.

## À retenir

- Un daemon travaille en coulisses.
- systemd le gère souvent.
