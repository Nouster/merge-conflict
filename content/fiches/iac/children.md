---
mot: CHILDREN
titre: children
niveau: 1
voir_aussi: [GROUPE, INVENTAIRE, ALL]
docs:
  - titre: Documentation d'Ansible – Groupes de groupes
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html#grouping-groups-parent-child-group-relationships
defis:
  - affirmation: "Une machine ne peut appartenir qu'à un seul groupe."
    reponse: faux
    explication: "Elle peut être dans plusieurs."
    phrase: "Oublier `:children` dans le nom de section : `web` et `db` deviennent des noms de machines."
  - affirmation: "Viser le groupe parent vise aussi les machines de ses groupes enfants."
    reponse: vrai
    explication: "`prod` contient `web` et `db`."
    phrase: "Viser le parent vise toutes les machines des enfants."
---

## Définition

**children** sert à créer un **groupe de groupes** : `prod` contient `web` et `db`. Viser `prod`, c'est viser toutes leurs machines. Les variables du parent descendent aux enfants.

## Analogie

Une région qui regroupe des départements, qui regroupent des villes.

## En pratique

```ini
[web]
web1
web2

[db]
db1

[prod:children]
web
db
```

## Pièges courants

- Oublier `:children` dans le nom de section : `web` et `db` deviennent des noms de machines.
- Créer des imbrications si profondes que plus personne ne sait d'où vient une variable.

## À retenir

- `children` crée un groupe de groupes.
- Viser le parent vise toutes les machines des enfants.
