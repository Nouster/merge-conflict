---
mot: PORT
titre: "Port réseau"
niveau: 1
voir_aussi: [FIREWALL, SSH, SCAN]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Changer le numéro de port rend un service invisible."
    reponse: faux
    explication: "Un balayage le retrouve."
    phrase: "Un port désigne un service sur une machine."
  - affirmation: "Moins de ports ouverts signifie moins de surface d'attaque."
    reponse: vrai
    explication: "Chaque service exposé peut avoir une faille."
    phrase: "On ferme les ports inutiles."
---

## Définition

Un **port** est un **numéro qui identifie un service** sur une machine : 443 pour HTTPS, 22 pour SSH. Chaque port ouvert est une porte à surveiller.

## Analogie

Les numéros d'appartement d'un immeuble : l'adresse ne suffit pas.

## En pratique

```bash
# Lister les ports en écoute sur sa machine
ss -tln
```

## Pièges courants

- Exposer une base de données sur Internet.
- Croire qu'un numéro de port inhabituel suffit à cacher un service.

## À retenir

- Un port désigne un service sur une machine.
- On ferme les ports inutiles.
