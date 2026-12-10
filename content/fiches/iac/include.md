---
mot: INCLUDE
titre: include_tasks
niveau: 2
voir_aussi: [TASKS, WHEN, ROLE]
docs:
  - titre: Documentation d'Ansible – Réutiliser des fichiers de tâches
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse.html
defis:
  - affirmation: "`include_tasks` et `import_tasks` se comportent exactement pareil."
    reponse: faux
    explication: "L'un est dynamique, l'autre statique."
    phrase: "Mettre des tags sur un include en croyant qu'ils descendent aux tâches : il faut `apply`."
  - affirmation: "`include_tasks` peut choisir son fichier avec une variable."
    reponse: vrai
    explication: "Car il est lu à l'exécution."
    phrase: "Le fichier inclus peut venir d'une variable."
---

## Définition

`include_tasks` charge une liste de tâches **pendant l'exécution**. Comme il est dynamique, le nom du fichier peut venir d'une variable, par exemple selon la distribution. `import_tasks`, lui, est lu avant de démarrer.

## Analogie

Ouvrir le bon chapitre d'un manuel selon la panne constatée.

## En pratique

```yaml
- name: Tâches propres à la distribution
  ansible.builtin.include_tasks: "{{ ansible_facts['os_family'] | lower }}.yml"
```

## Pièges courants

- Mettre des tags sur un include en croyant qu'ils descendent aux tâches : il faut `apply`.
- Utiliser include quand import suffirait : `--list-tasks` ne voit pas les tâches dynamiques.

## À retenir

- include est dynamique, import est statique.
- Le fichier inclus peut venir d'une variable.
