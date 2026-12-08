---
mot: CHANGED
titre: Changed
niveau: 3
voir_aussi: [IDEMPOTENCE, TACHE, DRYRUN]
docs:
  - titre: Documentation d'Ansible – Gestion des erreurs et changed_when
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_error_handling.html
defis:
  - affirmation: "`changed` signifie que la tâche a échoué."
    reponse: faux
    explication: "Une tâche échouée est `failed` ; `changed` indique une modification réelle."
    phrase: "`changed` = la tâche a modifié la machine."
  - affirmation: "Un playbook idempotent affiche `changed=0` au second passage."
    reponse: vrai
    explication: "Plus rien à modifier."
    phrase: "Au second passage, `changed=0` est attendu."
---

## Définition

**`changed`** signale qu'une tâche a **modifié la machine** (par opposition à `ok`, déjà conforme). Le bilan final compte les tâches `ok`, `changed`, `failed`… et sert de test d'idempotence : au second passage, `changed` doit valoir 0.

## Analogie

Le voyant « modifié » d'un document : il s'allume seulement si tu as vraiment changé quelque chose.

## En pratique

```bash
ansible-playbook site.yml
# PLAY RECAP
# web1 : ok=5  changed=2  unreachable=0  failed=0  skipped=0
```

```yaml
- name: Lancer la migration
  ansible.builtin.command: ./migrer.sh
  register: migration
  changed_when: "'appliquée' in migration.stdout"
```

## Pièges courants

- Voir `changed` à chaque passage sur une tâche `command` ou `shell` : elle n'est pas idempotente, il faut régler `changed_when`.
- Ignorer un `changed` inattendu au second passage : c'est le signe d'une tâche non idempotente ou d'une dérive.

## À retenir

- `changed` = la tâche a modifié la machine.
- Au second passage, `changed=0` est attendu.
- `changed_when` règle l'état d'une commande.
