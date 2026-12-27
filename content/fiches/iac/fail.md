---
mot: FAIL
titre: Module fail
niveau: 1
voir_aussi: [WHEN, RESCUE, PLAYBOOK]
docs:
  - titre: Documentation d'Ansible – Module fail
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/fail_module.html
defis:
  - affirmation: "Le module fail relance la tâche précédente."
    reponse: faux
    explication: "Il provoque un échec volontaire, avec un message."
    phrase: "Croire que fail réessaie : il arrête l'hôte concerné."
  - affirmation: "Le paramètre msg personnalise le message d'échec."
    reponse: vrai
    explication: "Le message apparaît dans la sortie d'Ansible."
    phrase: "fail arrête, msg explique."
---

## Définition

Le module **fail** fait **échouer volontairement** l'exécution avec un **message** choisi, le plus souvent sous condition `when`.

## Analogie

Le videur qui refuse l'entrée et dit pourquoi.

## En pratique

```yaml
- name: Refuser un système non prévu
  ansible.builtin.fail:
    msg: "Seul Debian est pris en charge"
  when: ansible_facts['os_family'] != 'Debian'
```

## Pièges courants

- Croire que fail réessaie : il arrête l'hôte concerné.
- Croire qu'il arrête tous les hôtes : les autres continuent par défaut.

## À retenir

- fail arrête, msg explique.
- Presque toujours avec `when`.
