---
mot: ANYERRORS
titre: "any_errors_fatal"
niveau: 3
voir_aussi: [RESCUE]
docs:
  - titre: "Ansible – Gestion des erreurs"
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_error_handling.html
defis:
  - affirmation: "Par défaut, un échec sur une machine arrête le play pour toutes les autres."
    reponse: faux
    explication: "Par défaut, seules les machines en échec sont retirées."
    phrase: "Croire qu'un échec arrête tout par défaut : les autres machines continuent."
  - affirmation: "Avec `any_errors_fatal: true`, un échec sur une machine arrête le play pour toutes."
    reponse: vrai
    explication: "La tâche se termine sur le lot, puis le play s'arrête."
    phrase: "any_errors_fatal : un échec, tout le monde s'arrête."
---

## Définition

**`any_errors_fatal: true`** fait qu'**un seul échec arrête le play pour toutes les machines**. Utile quand un cluster à moitié mis à jour serait pire que rien.

## Analogie

Une cordée : si l'un ne peut plus avancer, tout le groupe s'arrête.

## En pratique

```yaml
- hosts: cluster
  any_errors_fatal: true  # tout ou rien
  tasks:
    - ansible.builtin.ping:
```

## Pièges courants

- Croire qu'un échec arrête tout par défaut : les autres machines continuent.
- Croire qu'il annule les changements déjà faits : il arrête, il ne revient pas en arrière.

## À retenir

- any_errors_fatal : un échec, tout le monde s'arrête.
- Se pose sur un play ou un bloc.
