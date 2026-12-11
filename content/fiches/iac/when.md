---
mot: WHEN
titre: When
niveau: 3
voir_aussi: [TACHE, FACTS, JINJA]
docs:
  - titre: Documentation d'Ansible – Les conditions
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_conditionals.html
defis:
  - affirmation: "La condition d'un `when` s'écrit entre `{{ }}`."
    reponse: faux
    explication: "Elle est déjà une expression Jinja : pas d'accolades."
    phrase: "Écrire une condition avec des accolades : elle est déjà une expression Jinja."
  - affirmation: "Une tâche dont le `when` est faux apparaît « skipped »."
    reponse: vrai
    explication: "Elle n'est pas exécutée."
    phrase: "Tâche non exécutée : `skipped`."
---

## Définition

**`when`** n'exécute la tâche que si une **condition** est vraie : famille de système, valeur d'une variable, résultat d'une tâche précédente. La condition est une expression Jinja **sans accolades**.

## Analogie

Un panneau « si pluie, prendre le parapluie » : l'action n'a lieu que si la condition se vérifie.

## En pratique

```yaml
- name: Installer nginx sur Debian
  ansible.builtin.apt:
    name: nginx
  when: ansible_facts['os_family'] == "Debian"
- name: Installer nginx sur Red Hat
  ansible.builtin.dnf:
    name: nginx
  when: ansible_facts['os_family'] == "RedHat"
```

## Pièges courants

- Écrire une condition avec des accolades : elle est déjà une expression Jinja.
- Attendre qu'une tâche sautée change quelque chose : sans condition vraie, elle est « skipped », pas « ok ».

## À retenir

- Condition Jinja, sans accolades.
- Tâche non exécutée : `skipped`.
- Se combine avec les facts et `register`.
