---
mot: SETFACT
titre: set_fact
niveau: 2
voir_aussi: [REGISTER, VARS, PRECEDENCE]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.set_fact
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/set_fact_module.html
defis:
  - affirmation: "Une variable créée par set_fact est commune à toutes les machines."
    reponse: faux
    explication: "Elle vaut pour une machine."
    phrase: "Croire qu'elle est partagée : chaque machine a sa propre valeur."
  - affirmation: "set_fact sert à calculer une valeur pendant l'exécution."
    reponse: vrai
    explication: "À partir d'autres variables."
    phrase: "On l'utilise pour calculer une valeur."
---

## Définition

`set_fact` crée une variable **pendant l'exécution**, pour la machine en cours. On s'en sert pour calculer une valeur à partir d'un résultat (`register`) ou d'autres variables. Elle reste disponible pour les tâches suivantes.

## Analogie

Noter une mesure sur la fiche d'un patient pendant la visite.

## En pratique

```yaml
- name: Lire la version installée
  ansible.builtin.command: nginx -v
  register: sortie
  changed_when: false

- name: Garder seulement le numéro
  ansible.builtin.set_fact:
    nginx_version: "{{ sortie.stderr | regex_search('[0-9.]+') }}"
```

## Pièges courants

- Croire qu'elle est partagée : chaque machine a sa propre valeur.
- S'en servir pour des constantes : `vars` ou group_vars sont plus lisibles.

## À retenir

- set_fact crée une variable par machine, en cours de route.
- On l'utilise pour calculer une valeur.
