---
mot: TAGS
titre: Tags
niveau: 3
voir_aussi: [PLAYBOOK, TACHE, ROLE]
docs:
  - titre: Documentation d'Ansible – Les tags
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_tags.html
defis:
  - affirmation: "Sans `--tags`, Ansible n'exécute aucune tâche étiquetée."
    reponse: faux
    explication: "Sans filtre, il exécute tout."
    phrase: "`--tags` n'exécute que ce qui est étiqueté."
  - affirmation: "`--skip-tags` exclut les tâches portant ces tags."
    reponse: vrai
    explication: "L'inverse de `--tags`."
    phrase: "`--skip-tags` fait l'inverse."
---

## Définition

Un **tag** est une étiquette posée sur une tâche, un rôle ou un play. `--tags nginx` **n'exécute que** ce qui porte ce tag, `--skip-tags` l'**exclut**. Pratique pour rejouer une partie d'un long playbook.

## Analogie

Les onglets colorés d'un classeur : on ouvre directement la section voulue sans tout feuilleter.

## En pratique

```yaml
- name: Mettre à jour nginx
  ansible.builtin.apt:
    name: nginx
    state: latest
  tags: nginx
```

```bash
ansible-playbook site.yml --tags nginx
ansible-playbook site.yml --skip-tags nginx
```

## Pièges courants

- Filtrer par tags sans connaître ceux qui existent : `--list-tags` les liste.
- Oublier qu'une tâche dont le tag n'est pas demandé est ignorée, même si une autre en dépend.

## À retenir

- `--tags` n'exécute que ce qui est étiqueté.
- `--skip-tags` fait l'inverse.
- `--list-tags` liste les tags.
