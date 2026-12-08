---
mot: UNREACHABLE
titre: Unreachable
niveau: 3
voir_aussi: [SSH, INVENTAIRE, HOTE]
docs:
  - titre: Documentation d'Ansible – Détails de connexion
    url: https://docs.ansible.com/ansible/latest/inventory_guide/connection_details.html
defis:
  - affirmation: "`unreachable` veut dire que la tâche a échoué sur une machine joignable."
    reponse: faux
    explication: "Cela, c'est `failed` ; `unreachable` : la machine n'a pas été atteinte."
    phrase: "Confondre avec `failed` : une tâche `failed` s'est bien exécutée, puis a échoué."
  - affirmation: "Pour un hôte `unreachable`, le problème est la connexion et non le playbook."
    reponse: vrai
    explication: "Clé SSH, utilisateur, DNS ou pare-feu."
    phrase: "Le problème est la connexion, pas le playbook."
---

## Définition

**`unreachable`** est le statut d'un hôte qu'Ansible **n'a pas pu joindre** : le play n'a même pas commencé dessus. Le message typique est `Failed to connect to the host via ssh`. On cherche donc du côté de SSH, de l'inventaire et du réseau.

## Analogie

Le livreur sonne et personne n'ouvre : le colis n'a pas été refusé, il n'a simplement pas été remis.

## En pratique

```bash
ansible-playbook site.yml
# fatal: [web1]: UNREACHABLE! => {"msg": "Failed to connect to the host via ssh"}
ssh -v ada@web1.example.com
ansible-inventory --list
```

## Pièges courants

- Chercher l'erreur dans le playbook : la machine n'a pas été atteinte, le problème est la connexion (SSH, clé, DNS, pare-feu).
- Confondre avec `failed` : une tâche `failed` s'est bien exécutée, puis a échoué.

## À retenir

- Le problème est la connexion, pas le playbook.
- Tester à la main avec `ssh -v`.
- Vérifier l'inventaire avec `ansible-inventory --list`.
