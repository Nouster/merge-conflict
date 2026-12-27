---
mot: SKIPPED
titre: "skipped"
niveau: 1
voir_aussi: [WHEN, CHANGED, ASSERT]
docs:
  - titre: Documentation d'Ansible – Conditions
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_conditionals.html
defis:
  - affirmation: "`skipped=2` signale deux tâches en échec."
    reponse: faux
    explication: "Elles ont été ignorées ; les échecs sont comptés dans `failed`."
    phrase: "Le lire comme un échec : la tâche a seulement été ignorée."
  - affirmation: "Une condition `when` fausse augmente le compteur `skipped`."
    reponse: vrai
    explication: "La tâche n'est pas exécutée sur cette machine."
    phrase: "Un `when` faux : la tâche est ignorée."
---

## Définition

**`skipped`** compte les **tâches ignorées** sur une machine, le plus souvent parce que leur condition `when` est fausse.

## Analogie

Une étape de recette « si vous avez un four » : sans four, on la saute, sans rater le plat.

## En pratique

```yaml
- name: seulement sur Debian
  ansible.builtin.apt:
    name: nginx
  when: ansible_facts['os_family'] == 'Debian'  # sinon skipped
```

## Pièges courants

- Le lire comme un échec : la tâche a seulement été ignorée.
- Ne pas le regarder : un `when` mal écrit peut tout ignorer sans erreur.

## À retenir

- Ignorée, pas en échec.
- Un `when` faux : la tâche est ignorée.
