---
mot: ASYNC
titre: Async
niveau: 2
voir_aussi: [UNTIL, FORKS, TACHE]
docs:
  - titre: Documentation d'Ansible – Actions asynchrones
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_async.html
defis:
  - affirmation: "Avec `poll: 0`, Ansible attend la fin de la tâche."
    reponse: faux
    explication: "Il passe à la suite sans attendre."
    phrase: "Croire que la tâche est finie après `poll: 0`."
  - affirmation: "`async` fixe la durée maximale de la tâche."
    reponse: vrai
    explication: "Au-delà, elle est en échec."
    phrase: "`async` borne, `poll` surveille."
---

## Définition

**`async`** **lance une tâche longue en arrière-plan**, avec une durée maximale. `poll` dit à quelle fréquence vérifier.

## Analogie

Lancer une lessive et revenir plus tard.

## En pratique

```yaml
- ansible.builtin.command: /opt/sauvegarde.sh
  async: 3600 # durée maximale en secondes
  poll: 0     # ne pas attendre
  register: job
```

## Pièges courants

- Croire que la tâche est finie après `poll: 0`.
- Ne jamais vérifier le résultat : utiliser `async_status`.

## À retenir

- `async` borne, `poll` surveille.
- `poll: 0` : on n'attend pas.
