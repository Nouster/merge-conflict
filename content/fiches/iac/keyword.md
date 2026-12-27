---
mot: KEYWORD
titre: "Keyword"
niveau: 1
voir_aussi: [WHEN, BECOME, MODULE]
docs:
  - titre: Documentation d'Ansible – Keywords
    url: https://docs.ansible.com/ansible/latest/reference_appendices/playbooks_keywords.html
defis:
  - affirmation: "`when` est un paramètre du module `apt`."
    reponse: faux
    explication: "C'est un mot réservé de la tâche, au même niveau que le module."
    phrase: "L'indenter sous le module : il est pris pour un paramètre."
  - affirmation: "`become` peut se placer sur un play ou sur une tâche."
    reponse: vrai
    explication: "La portée dépend de l'endroit où on l'écrit."
    phrase: "La portée dépend de l'endroit où on l'écrit."
---

## Définition

Un **keyword** est un **mot réservé** qui règle le comportement d'un play, d'un bloc ou d'une tâche : `when`, `loop`, `become`.

## Analogie

Les annotations en marge d'une recette (« si besoin », « trois fois »), à part des ingrédients.

## En pratique

```yaml
- name: installer nginx
  ansible.builtin.apt:
    name: nginx      # paramètre du module
  become: true       # keyword de la tâche
```

## Pièges courants

- L'indenter sous le module : il est pris pour un paramètre.
- Nommer une variable comme un mot réservé, par exemple `when`.

## À retenir

- Il règle la tâche, pas le module.
- La portée dépend de l'endroit où on l'écrit.
