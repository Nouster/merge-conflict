---
mot: LXC
titre: "LXC"
niveau: 3
voir_aussi: [PROVIDER]
docs:
  - titre: "Linux Containers – Introduction à LXC"
    url: https://linuxcontainers.org/lxc/introduction/
defis:
  - affirmation: "Un conteneur LXC démarre son propre noyau, comme une machine virtuelle."
    reponse: faux
    explication: "Il partage le noyau de l'hôte."
    phrase: "Le prendre pour une VM : il partage le noyau de l'hôte."
  - affirmation: "LXC fait tourner des conteneurs système sous Linux."
    reponse: vrai
    explication: "Chacun ressemble à un système Linux complet."
    phrase: "LXC : des conteneurs système Linux."
---

## Définition

**LXC** fait tourner des **conteneurs système** : chacun ressemble à une machine Linux complète, mais partage le **noyau de l'hôte**, ce qui le rend léger.

## Analogie

Des appartements dans un même immeuble : chacun chez soi, mais les fondations sont communes.

## En pratique

```bash
lxc-create -n essai -t download
lxc-start -n essai  # démarre le conteneur
```

## Pièges courants

- Le prendre pour une VM : il partage le noyau de l'hôte.
- Le confondre avec Docker : LXC vise un système entier, Docker plutôt une application.

## À retenir

- LXC : des conteneurs système Linux.
- Léger, mais lié au noyau Linux.
