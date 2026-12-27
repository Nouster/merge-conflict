---
mot: MUTABLE
titre: Infrastructure mutable
niveau: 3
voir_aussi: [OVERLAY, SYNC]
docs:
  - titre: "HashiCorp – Infrastructure immuable"
    url: https://developer.hashicorp.com/terraform/tutorials/provision/packer
defis:
  - affirmation: "Une infrastructure mutable remplace ses serveurs à chaque changement."
    reponse: faux
    explication: "C'est l'approche immuable ; la mutable corrige en place."
    phrase: "Mutable : on modifie l'existant."
  - affirmation: "Les corrections en place favorisent la dérive entre serveurs."
    reponse: vrai
    explication: "Chaque machine accumule son propre historique."
    phrase: "Modifier en place fait diverger."
---

## Définition

Une infrastructure **mutable** est **modifiée en place** : on met à jour les serveurs existants au lieu d'en créer de neufs.

## Analogie

Rénover une maison pièce par pièce en y habitant, plutôt que d'en bâtir une autre.

## En pratique

```bash
# mutable : on retouche le serveur existant
ssh web1 "sudo apt-get upgrade -y nginx"
# immuable : nouvelle image, nouveau serveur
```

## Pièges courants

- Croire qu'Ansible interdit la dérive sur ce qu'il ne décrit pas.
- Oublier de reporter une retouche dans le code.

## À retenir

- Mutable : on modifie l'existant.
- Modifier en place fait diverger.
