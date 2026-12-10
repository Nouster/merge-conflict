---
mot: APPARMOR
titre: AppArmor
niveau: 3
voir_aussi: [SELINUX, SECCOMP, CHROOT]
docs:
  - titre: Ubuntu – AppArmor
    url: https://documentation.ubuntu.com/server/how-to/security/apparmor/
defis:
  - affirmation: "AppArmor remplace les droits Unix classiques."
    reponse: faux
    explication: "Il s'ajoute à eux."
    phrase: "AppArmor s'ajoute aux droits Unix classiques."
  - affirmation: "Un profil en mode « complain » journalise sans bloquer."
    reponse: vrai
    explication: "Pour l'ajuster."
    phrase: "Le mode « complain » journalise sans bloquer."
---

## Définition

**AppArmor** est un module de sécurité Linux qui limite, **par programme**, les fichiers, capacités et accès réseau autorisés, grâce à des **profils**. Il s'**ajoute** aux droits Unix : même lancé en root, un programme confiné reste limité. Ubuntu l'active par défaut, et Docker applique un profil à chaque conteneur.

## Analogie

Un badge qui n'ouvre que les portes du service du porteur, même s'il est directeur.

## En pratique

```bash
sudo aa-status                          # profils chargés
sudo aa-complain /usr/sbin/nginx        # journaliser sans bloquer, pour ajuster
sudo aa-enforce /usr/sbin/nginx         # puis appliquer
```

## Pièges courants

- Désactiver AppArmor au premier blocage au lieu d'ajuster le profil.
- Croire qu'un service lancé en root échappe à son profil.

## À retenir

- AppArmor s'ajoute aux droits Unix classiques.
- Le mode « complain » journalise sans bloquer.
