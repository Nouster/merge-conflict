---
mot: GROUPVARS
titre: group_vars
niveau: 1
voir_aussi: [HOSTVARS, GROUPE, INVENTAIRE]
docs:
  - titre: Documentation d'Ansible – Organiser host_vars et group_vars
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html#organizing-host-and-group-variables
defis:
  - affirmation: "Les fichiers de group_vars doivent porter un nom libre."
    reponse: faux
    explication: "Le nom du fichier est celui du groupe."
    phrase: "Mal nommer le fichier (`webs.yml` pour le groupe `web`) : il est ignoré sans erreur."
  - affirmation: "`group_vars/web.yml` s'applique à toutes les machines du groupe web."
    reponse: vrai
    explication: "Une fois pour tout le groupe."
    phrase: "Une variable de groupe vaut pour toutes ses machines."
---

## Définition

Le dossier **group_vars** range les variables **par groupe** : `group_vars/web.yml` vaut pour toutes les machines du groupe `web`. On le place à côté de l'inventaire ou du playbook.

## Analogie

Le règlement d'un étage : il vaut pour tous les bureaux de l'étage.

## En pratique

```yaml
# group_vars/web.yml
http_port: 80
max_clients: 200
```

## Pièges courants

- Mal nommer le fichier (`webs.yml` pour le groupe `web`) : il est ignoré sans erreur.
- Copier la même valeur dans chaque host_vars au lieu de la mettre au niveau du groupe.

## À retenir

- Le nom du fichier est celui du groupe.
- Une variable de groupe vaut pour toutes ses machines.
