---
mot: SOCKET
titre: "Socket"
niveau: 1
voir_aussi: [KERNEL, SSH, SYSTEMD]
docs:
  - titre: Documentation d'Ansible – Débogage réseau
    url: https://docs.ansible.com/ansible/latest/network/user_guide/network_debug_troubleshooting.html
defis:
  - affirmation: "Un socket sert uniquement à communiquer entre deux machines."
    reponse: faux
    explication: "Un socket Unix relie des processus d'une même machine."
    phrase: "Le croire réservé au réseau : il relie aussi des processus locaux."
  - affirmation: "Un socket réseau est identifié par une adresse IP et un port."
    reponse: vrai
    explication: "Les deux ensemble désignent le point d'écoute."
    phrase: "Sur le réseau : une adresse et un port."
---

## Définition

Un **socket** est un **point de communication** entre processus, sur la même machine (fichier) ou à travers le réseau (adresse et port).

## Analogie

Une prise téléphonique : chacun se branche à un bout pour parler.

## En pratique

```bash
ss -lx    # sockets Unix en écoute
ss -lt    # sockets TCP en écoute
```

## Pièges courants

- Le croire réservé au réseau : il relie aussi des processus locaux.
- Donner à tous l'accès au socket Docker : c'est presque un accès root.

## À retenir

- Deux processus, un point d'échange.
- Sur le réseau : une adresse et un port.
