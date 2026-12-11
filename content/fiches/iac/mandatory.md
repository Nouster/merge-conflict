---
mot: MANDATORY
titre: Filtre mandatory
niveau: 2
voir_aussi: [DEFAULTS, JINJA, ARGSPEC]
docs:
  - titre: Documentation d'Ansible – Rendre une variable obligatoire
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_filters.html#making-variables-mandatory
defis:
  - affirmation: "Une variable absente provoque toujours une erreur claire."
    reponse: faux
    explication: "Parfois une chaîne vide passe."
    phrase: "Le mettre sur une variable qui a une valeur par défaut : il ne sert à rien."
  - affirmation: "`mandatory` fait échouer la tâche si la variable n'est pas définie."
    reponse: vrai
    explication: "Avec un message clair."
    phrase: "On lui donne un message qui dit quoi faire."
---

## Définition

Le filtre **mandatory** fait **échouer** une tâche si la variable n'existe pas, au lieu de continuer avec une valeur vide. On peut lui donner un message qui explique quoi définir.

## Analogie

Une case obligatoire sur un formulaire en ligne.

## En pratique

```yaml
- name: Ouvrir le port
  ansible.builtin.debug:
    msg: "Port {{ appli_port | mandatory('Définis appli_port dans group_vars') }}"
```

## Pièges courants

- Le mettre sur une variable qui a une valeur par défaut : il ne sert à rien.
- Préférer un message obscur à un message qui dit où définir la variable.

## À retenir

- mandatory échoue si la variable manque.
- On lui donne un message qui dit quoi faire.
