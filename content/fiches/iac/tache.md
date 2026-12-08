---
mot: TACHE
titre: Tâche
niveau: 1
voir_aussi: [PLAYBOOK, MODULE]
docs:
  - titre: Documentation d'Ansible – Les playbooks
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html
defis:
  - affirmation: "L'ordre des tâches d'un play n'a pas d'importance."
    reponse: faux
    explication: "Elles s'exécutent de haut en bas, et une tâche peut dépendre de la précédente."
    phrase: "Penser que l'ordre est sans importance : une tâche peut dépendre de celle qui la précède."
  - affirmation: "Les tâches d'un play s'exécutent dans l'ordre où elles sont écrites."
    reponse: vrai
    explication: "De haut en bas, sur chaque machine ciblée."
    phrase: "Exécutées dans l'ordre, de haut en bas."
---

## Définition

Une **tâche** est une action unique d'un playbook : elle appelle un **module** avec ses paramètres. Les tâches s'exécutent **dans l'ordre**, de haut en bas.

## Analogie

Une ligne de la recette, « battre les œufs » : chaque ligne fait une chose, et l'ordre compte.

## En pratique

```yaml
tasks:
  - name: Créer le dossier de l'application
    ansible.builtin.file:
      path: /srv/app
      state: directory
```

## Pièges courants

- Oublier le `name:` : sans lui, le bilan n'affiche que le nom du module et on ne sait plus quelle tâche a échoué.
- Penser que l'ordre est sans importance : une tâche peut dépendre de celle qui la précède.

## À retenir

- Une action = un module + ses paramètres.
- Exécutées dans l'ordre, de haut en bas.
