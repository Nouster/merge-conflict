---
mot: ETC
titre: /etc
niveau: 1
voir_aussi: [LINUX, FICHIER, INVENTAIRE]
docs:
  - titre: Filesystem Hierarchy Standard – /etc
    url: https://refspecs.linuxfoundation.org/FHS_3.0/fhs/ch03s07.html
defis:
  - affirmation: "/etc contient les fichiers personnels des utilisateurs."
    reponse: faux
    explication: "Les fichiers personnels sont dans /home."
    phrase: "Chercher ses documents dans /etc : ce dossier sert à la configuration du système."
  - affirmation: "/etc contient la configuration du système et des services."
    reponse: vrai
    explication: "nginx, SSH et bien d'autres y lisent leurs réglages."
    phrase: "La configuration système vit dans /etc."
---

## Définition

**/etc** est le dossier Linux des **fichiers de configuration** du système et des services. Les outils d'IaC y écrivent souvent.

## Analogie

Le tableau électrique d'un immeuble : tous les réglages au même endroit.

## En pratique

```bash
ls /etc/ssh/sshd_config
cat /etc/hosts
```

## Pièges courants

- Chercher ses documents dans /etc : ce dossier sert à la configuration du système.
- Oublier qu'écrire dans `/etc` demande en général les droits root.

## À retenir

- La configuration système vit dans /etc.
- Écriture réservée à root.
