---
mot: VARS
titre: vars
niveau: 2
voir_aussi: [VARSFILES, PRECEDENCE, PLAYBOOK]
docs:
  - titre: Documentation d'Ansible – Utiliser les variables
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_variables.html
defis:
  - affirmation: "Les variables de `vars:` dans un play sont les plus faibles."
    reponse: faux
    explication: "Elles passent avant group_vars."
    phrase: "Y mettre des valeurs propres à une machine : elles vont dans host_vars."
  - affirmation: "`vars:` peut se poser sur un play, un bloc ou une tâche."
    reponse: vrai
    explication: "Sa portée suit l'endroit."
    phrase: "Sa portée dépend de l'endroit : play, bloc ou tâche."
---

## Définition

`vars:` définit des variables **directement dans le playbook**, au niveau d'un play, d'un bloc ou d'une tâche. Elles l'emportent sur celles de l'inventaire, mais pas sur `set_fact` ni sur `-e`.

## Analogie

Une note collée sur la recette elle-même, qui passe avant le livre de cuisine.

## En pratique

```yaml
- name: Déployer l'appli
  hosts: web
  vars:
    appli_version: "2.4"
  tasks:
    - name: Afficher la version
      ansible.builtin.debug:
        msg: "Version {{ appli_version }}"
```

## Pièges courants

- Y mettre des valeurs propres à une machine : elles vont dans host_vars.
- Croire qu'elles battent `-e` : la ligne de commande gagne toujours.

## À retenir

- `vars:` définit des variables dans le playbook.
- Sa portée dépend de l'endroit : play, bloc ou tâche.
