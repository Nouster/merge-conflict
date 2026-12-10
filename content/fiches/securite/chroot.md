---
mot: CHROOT
titre: chroot
niveau: 3
voir_aussi: [APPARMOR, SECCOMP, CLOISONNER]
docs:
  - titre: man7 – chroot(2)
    url: https://man7.org/linux/man-pages/man2/chroot.2.html
defis:
  - affirmation: "Un chroot isole un programme aussi bien qu'un conteneur."
    reponse: faux
    explication: "Il n'isole que l'arborescence de fichiers."
    phrase: "Un chroot n'isole que l'arborescence de fichiers."
  - affirmation: "Un processus root peut sortir d'un chroot."
    reponse: vrai
    explication: "Ce n'est pas une frontière de sécurité."
    phrase: "Un processus root peut en sortir."
---

## Définition

**chroot** fait croire à un programme qu'un dossier est la **racine** `/` : il ne voit plus le reste des fichiers. Apparu dans Unix en 1979, c'est l'ancêtre des conteneurs. Il n'isole **que les fichiers**, pas les processus ni le réseau, et un processus root peut en sortir.

## Analogie

Un enfant dans une pièce dont on a masqué les portes : il ne voit qu'elle, mais entend tout le reste de la maison.

## En pratique

```bash
sudo mkdir -p /srv/prison/bin
sudo cp /bin/bash /srv/prison/bin/
sudo chroot /srv/prison /bin/bash   # « / » désigne maintenant /srv/prison
```

## Pièges courants

- Lancer un service en root dans un chroot et le croire enfermé.
- Croire qu'un chroot isole le réseau ou les processus.

## À retenir

- Un chroot n'isole que l'arborescence de fichiers.
- Un processus root peut en sortir.
