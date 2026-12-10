---
mot: SELINUX
titre: SELinux
niveau: 3
voir_aussi: [APPARMOR, SECCOMP, MOINDRE]
docs:
  - titre: Red Hat – Utiliser SELinux
    url: https://docs.redhat.com/fr/documentation/red_hat_enterprise_linux/9/html/using_selinux/index
defis:
  - affirmation: "Désactiver SELinux est la bonne réponse à un refus d'accès."
    reponse: faux
    explication: "On corrige l'étiquette ou la règle."
    phrase: "On corrige l'étiquette ou la règle plutôt que de désactiver SELinux."
  - affirmation: "SELinux étiquette chaque fichier et chaque processus."
    reponse: vrai
    explication: "Les règles comparent les étiquettes."
    phrase: "SELinux étiquette chaque fichier et chaque processus."
---

## Définition

**SELinux** est un contrôle d'accès **obligatoire** du noyau Linux, conçu par la NSA et activé par défaut sur Red Hat et Fedora. Chaque fichier et processus porte une **étiquette** (contexte) ; une politique dit quelles étiquettes peuvent interagir. Un serveur web piraté ne peut alors pas lire les fichiers hors de son étiquette.

## Analogie

Les couleurs de badges d'un hôpital : le badge « visiteur » n'ouvre jamais la pharmacie.

## En pratique

```bash
getenforce                                   # Enforcing, Permissive ou Disabled
ls -Z /var/www/html/index.html               # voir l'étiquette d'un fichier
sudo restorecon -Rv /var/www/html            # remettre les étiquettes attendues
```

## Pièges courants

- Faire `setenforce 0` en production au premier blocage.
- Copier des fichiers avec `mv` et garder une mauvaise étiquette.

## À retenir

- On corrige l'étiquette ou la règle plutôt que de désactiver SELinux.
- SELinux étiquette chaque fichier et chaque processus.
