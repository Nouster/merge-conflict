---
mot: ITEM
titre: item
niveau: 2
voir_aussi: [BOUCLE, JINJA, VARS]
docs:
  - titre: Documentation d'Ansible – Les boucles
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_loops.html
defis:
  - affirmation: "`item` est une variable que l'on doit déclarer avant la boucle."
    reponse: faux
    explication: "Ansible la crée."
    phrase: "Imbriquer deux boucles sans renommer `item` : la boucle intérieure écrase l'extérieure."
  - affirmation: "`loop_control: loop_var` permet de renommer item."
    reponse: vrai
    explication: "Utile dans les boucles imbriquées."
    phrase: "`loop_var` le renomme."
---

## Définition

**item** est la variable qui contient l'**élément en cours** d'une boucle `loop`. Ansible la crée à chaque tour. Dans des boucles imbriquées, on la renomme avec `loop_control.loop_var`.

## Analogie

Le numéro de la personne qui passe au guichet : il change à chaque appel.

## En pratique

```yaml
- name: Installer des outils
  ansible.builtin.apt:
    name: "{{ item }}"
    state: present
  loop:
    - git
    - curl
    - htop
```

## Pièges courants

- Imbriquer deux boucles sans renommer `item` : la boucle intérieure écrase l'extérieure.
- Boucler sur `apt` alors qu'il accepte directement une liste dans `name`.

## À retenir

- item est l'élément en cours de la boucle.
- `loop_var` le renomme.
