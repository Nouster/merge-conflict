---
mot: UNGROUPED
titre: Groupe ungrouped
niveau: 1
voir_aussi: [ALL, GROUPE, INVENTAIRE]
docs:
  - titre: Documentation d'Ansible – Groupes par défaut
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html#default-groups
defis:
  - affirmation: "Une machine sans groupe est ignorée par Ansible."
    reponse: faux
    explication: "Elle est dans ungrouped."
    phrase: "Laisser des machines hors groupe par oubli : elles échappent aux playbooks qui visent un groupe."
  - affirmation: "Toute machine est au moins dans all et dans un autre groupe."
    reponse: vrai
    explication: "ungrouped si aucun autre."
    phrase: "Chaque machine est au moins dans all et dans un autre groupe."
---

## Définition

**ungrouped** est un groupe automatique qui contient les machines **qui ne sont rangées dans aucun autre groupe**. Avec `all`, il garantit que chaque machine appartient toujours à au moins deux groupes.

## Analogie

Le carton « divers » d'un déménagement.

## En pratique

```ini
# Cette machine est hors section : elle tombe dans ungrouped
bastion.exemple.fr

[web]
web1.exemple.fr
```

## Pièges courants

- Laisser des machines hors groupe par oubli : elles échappent aux playbooks qui visent un groupe.
- Croire qu'une machine sans groupe est ignorée.

## À retenir

- ungrouped contient les machines rangées nulle part.
- Chaque machine est au moins dans all et dans un autre groupe.
