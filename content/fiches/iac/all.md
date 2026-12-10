---
mot: ALL
titre: Groupe all
niveau: 1
voir_aussi: [UNGROUPED, GROUPE, INVENTAIRE]
docs:
  - titre: Documentation d'Ansible – Groupes par défaut
    url: https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html#default-groups
defis:
  - affirmation: "Il faut déclarer le groupe all dans l'inventaire."
    reponse: faux
    explication: "Il existe toujours."
    phrase: "Lancer un playbook risqué sur `all` par habitude."
  - affirmation: "Les variables de `group_vars/all.yml` s'appliquent à toutes les machines."
    reponse: vrai
    explication: "C'est le groupe le plus large."
    phrase: "`group_vars/all.yml` définit des variables pour tout le parc."
---

## Définition

**all** est un groupe qui existe **toujours** : il contient toutes les machines de l'inventaire. On l'utilise pour viser tout le parc ou pour définir des variables communes.

## Analogie

« À tous les habitants » sur une affiche de mairie.

## En pratique

```bash
# Vérifier que toutes les machines répondent
ansible all -m ansible.builtin.ping
```

## Pièges courants

- Lancer un playbook risqué sur `all` par habitude.
- Croire qu'il faut le créer à la main.

## À retenir

- `all` contient toujours toutes les machines.
- `group_vars/all.yml` définit des variables pour tout le parc.
