---
mot: TASKS
titre: Dossier tasks
niveau: 2
voir_aussi: [ROLE, TACHE, INCLUDE]
docs:
  - titre: Documentation d'Ansible – Structure d'un rôle
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse_roles.html#role-directory-structure
defis:
  - affirmation: "Un rôle sans dossier tasks est invalide."
    reponse: faux
    explication: "Il peut n'avoir que des handlers ou des variables."
    phrase: "Tout écrire dans `main.yml` : au-delà de cinquante lignes, on découpe."
  - affirmation: "Ansible lit d'abord `tasks/main.yml` quand il joue un rôle."
    reponse: vrai
    explication: "Le point d'entrée."
    phrase: "On le découpe en fichiers importés."
---

## Définition

Le dossier **tasks** contient les **tâches** d'un rôle. Ansible commence par `tasks/main.yml`, qui peut inclure d'autres fichiers pour découper le travail : installation, configuration, service.

## Analogie

La table des matières d'un manuel, qui renvoie vers chaque chapitre.

## En pratique

```yaml
# roles/nginx/tasks/main.yml
- name: Installation
  ansible.builtin.import_tasks: install.yml

- name: Configuration
  ansible.builtin.import_tasks: config.yml
```

## Pièges courants

- Tout écrire dans `main.yml` : au-delà de cinquante lignes, on découpe.
- Nommer le fichier `main.yaml` puis `main.yml` dans le même rôle : un seul est lu.

## À retenir

- tasks/main.yml est le point d'entrée du rôle.
- On le découpe en fichiers importés.
