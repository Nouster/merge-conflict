---
mot: IMAGE
titre: Image
niveau: 1
voir_aussi: [PACKER, INSTANCE, AMI]
docs:
  - titre: Documentation de Packer – Introduction
    url: https://developer.hashicorp.com/packer/docs/intro
defis:
  - affirmation: "Mettre à jour une image modifie aussi les machines déjà démarrées à partir d'elle."
    reponse: faux
    explication: "Elles en sont des copies indépendantes."
    phrase: "Croire qu'une nouvelle image met à jour les machines existantes : il faut les remplacer."
  - affirmation: "Des machines lancées depuis la même image partent du même contenu."
    reponse: vrai
    explication: "L'image est un modèle figé."
    phrase: "Une image est un modèle figé, réutilisable."
---

## Définition

Une **image** est un **modèle figé** d'une machine : système, logiciels et réglages. On la construit une fois, puis on démarre autant de machines **identiques** qu'on veut.

## Analogie

Un moule à gâteaux : chaque gâteau en sort pareil, mais changer le moule ne change pas ceux déjà cuits.

## En pratique

```bash
# Packer construit l'image décrite dans le dossier
packer init .
packer build .
```

## Pièges courants

- Croire qu'une nouvelle image met à jour les machines existantes : il faut les remplacer.
- Y graver un mot de passe : toutes les machines l'emportent.

## À retenir

- Une image est un modèle figé, réutilisable.
- On corrige l'image, puis on remplace les machines.
