---
mot: PLAY
titre: Play
niveau: 2
voir_aussi: [PLAYBOOK, HOSTS, TASKS]
docs:
  - titre: Documentation d'Ansible – Playbooks
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html
defis:
  - affirmation: "Un playbook ne peut contenir qu'un seul play."
    reponse: faux
    explication: "Il peut en enchaîner plusieurs."
    phrase: "Confondre play et playbook : le playbook est le fichier qui contient les plays."
  - affirmation: "Un play désigne les machines visées avec `hosts`."
    reponse: vrai
    explication: "C'est ce qui le relie à l'inventaire."
    phrase: "Un play : des hôtes et des tâches."
---

## Définition

Un **play** relie **un groupe de machines** à **une liste de tâches**. Un playbook en contient un ou plusieurs, exécutés dans l'ordre.

## Analogie

Une scène de théâtre : elle dit quels acteurs sont sur le plateau et ce qu'ils font.

## En pratique

```yaml
- name: Préparer le web   # un play
  hosts: web
  tasks:
    - ansible.builtin.package:
        name: nginx
        state: present
```

## Pièges courants

- Confondre play et playbook : le playbook est le fichier qui contient les plays.
- Confondre play et tâche : une tâche n'est qu'une action du play.

## À retenir

- Un play : des hôtes et des tâches.
- Un playbook : une suite de plays.
