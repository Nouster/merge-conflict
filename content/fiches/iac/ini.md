---
mot: INI
titre: Format INI
niveau: 1
voir_aussi: [INVENTAIRE, GROUPE, CHILDREN]
docs:
  - titre: Documentation d'Ansible – Formats d'inventaire
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html#inventory-basics-formats-hosts-and-groups
defis:
  - affirmation: "Un inventaire Ansible ne peut s'écrire qu'en INI."
    reponse: faux
    explication: "Le YAML marche aussi."
    phrase: "Mettre de longues listes de variables sur une ligne : elles se rangent mieux dans group_vars."
  - affirmation: "En INI, on peut donner des variables sur la ligne d'une machine."
    reponse: vrai
    explication: "`web1 ansible_port=2222`."
    phrase: "Ansible accepte aussi les inventaires en YAML."
---

## Définition

**INI** est un format texte simple : des **sections entre crochets** et une entrée par ligne. Ansible l'accepte pour l'inventaire : chaque section est un groupe, chaque ligne une machine.

## Analogie

Un carnet d'adresses avec des intercalaires.

## En pratique

```ini
[web]
web1.exemple.fr ansible_port=2222
web2.exemple.fr
```

## Pièges courants

- Mettre de longues listes de variables sur une ligne : elles se rangent mieux dans group_vars.
- Croire que le format est obligatoire : le YAML est accepté aussi.

## À retenir

- Une section entre crochets est un groupe, une ligne une machine.
- Ansible accepte aussi les inventaires en YAML.
