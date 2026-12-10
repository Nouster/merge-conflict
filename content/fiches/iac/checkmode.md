---
mot: CHECKMODE
titre: Mode check
niveau: 3
voir_aussi: [DIFFMODE, IDEMPOTENCE, CHANGED]
docs:
  - titre: Documentation d'Ansible – Mode check et mode diff
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html
defis:
  - affirmation: "En mode check, toutes les tâches savent prédire leur effet."
    reponse: faux
    explication: "`command` et `shell` sont sautées."
    phrase: "Croire qu'un check vert garantit un vrai passage vert : des tâches ont pu être sautées."
  - affirmation: "`check_mode: false` force une tâche à s'exécuter même en mode check."
    reponse: vrai
    explication: "Pour une lecture sans risque."
    phrase: "`check_mode: false` force une lecture sans risque."
---

## Définition

Le **mode check** (`--check`) est un **essai à blanc** : Ansible annonce ce qu'il changerait sans rien modifier. Les modules qui ne savent pas prédire leur effet (`command`, `shell`) sont **sautés**, ce qui peut fausser la suite.

## Analogie

Une répétition générale sans public.

## En pratique

```yaml
- name: Lire la version (sans risque, même en check)
  ansible.builtin.command: nginx -v
  register: version
  changed_when: false
  check_mode: false
```

## Pièges courants

- Croire qu'un check vert garantit un vrai passage vert : des tâches ont pu être sautées.
- Une tâche suivante qui lit un `register` vide en mode check, et échoue.

## À retenir

- `--check` simule sans rien modifier.
- `check_mode: false` force une lecture sans risque.
