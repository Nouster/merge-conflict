---
mot: GROUPE
titre: Groupe
niveau: 1
voir_aussi: [INVENTAIRE, HOTE]
docs:
  - titre: Documentation d'Ansible – L'inventaire
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html
defis:
  - affirmation: "Un hôte ne peut appartenir qu'à un seul groupe."
    reponse: faux
    explication: "Il peut en cumuler plusieurs, comme `web` et `prod`."
    phrase: "Croire qu'un hôte ne peut être que dans un seul groupe : il peut en cumuler plusieurs (`web`, `prod`)."
  - affirmation: "Le groupe `all` contient toutes les machines de l'inventaire."
    reponse: vrai
    explication: "Il existe toujours, sans être déclaré."
    phrase: "`all` = toutes les machines."
---

## Définition

Un **groupe** rassemble des hôtes sous un nom entre crochets, pour agir sur tous d'un coup (`hosts: web`). Un hôte peut être dans plusieurs groupes, et `all` les contient tous.

## Analogie

Une liste de diffusion : un seul envoi atteint tout le monde.

## En pratique

```ini
[web]
web1.example.com
web2.example.com

[prod:children]
web
```

## Pièges courants

- Croire qu'un hôte ne peut être que dans un seul groupe : il peut en cumuler plusieurs (`web`, `prod`).
- Oublier `:children` pour un groupe de groupes : `prod` serait lu comme une liste d'hôtes.

## À retenir

- Entre crochets : `[web]`.
- `all` = toutes les machines.
