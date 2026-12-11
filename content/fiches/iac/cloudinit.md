---
mot: CLOUDINIT
titre: cloud-init
niveau: 3
voir_aussi: [USERDATA, BAKE, SCRIPT]
docs:
  - titre: Documentation de cloud-init
    url: https://cloudinit.readthedocs.io/
defis:
  - affirmation: "cloud-init s'exécute à chaque redémarrage de la machine."
    reponse: faux
    explication: "Surtout au premier démarrage."
    phrase: "Oublier `#cloud-config` en première ligne : le fichier est pris pour un script."
  - affirmation: "cloud-init lit ses consignes dans les données utilisateur de l'instance."
    reponse: vrai
    explication: "Fournies par le cloud."
    phrase: "Il lit les données utilisateur de l'instance."
---

## Définition

**cloud-init** est l'outil standard qui configure une machine cloud **à son premier démarrage** : créer des utilisateurs, poser des clés SSH, installer des paquets, écrire des fichiers. Il lit ses consignes dans les **données utilisateur** fournies par le fournisseur.

## Analogie

Le livret d'accueil qu'un nouvel employé lit le premier jour.

## En pratique

```yaml
#cloud-config
package_update: true
packages:
  - nginx
users:
  - name: deploy
    ssh_authorized_keys:
      - ssh-ed25519 AAAAC3Nza exemple
```

## Pièges courants

- Oublier `#cloud-config` en première ligne : le fichier est pris pour un script.
- Mettre des tâches lourdes au démarrage : la machine met longtemps à être prête.

## À retenir

- cloud-init configure une machine à son premier démarrage.
- Il lit les données utilisateur de l'instance.
