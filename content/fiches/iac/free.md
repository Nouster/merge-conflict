---
mot: FREE
titre: "Stratégie free"
niveau: 2
voir_aussi: [FORKS, PLAYBOOK]
docs:
  - titre: "Ansible – stratégies d'exécution"
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_strategies.html
defis:
  - affirmation: "La stratégie par défaut est `free`."
    reponse: faux
    explication: "C'est `linear`."
    phrase: "L'utiliser quand une tâche dépend de l'avancement des autres hôtes."
  - affirmation: "Avec `free`, un hôte rapide n'attend pas les autres à chaque tâche."
    reponse: vrai
    explication: "Chacun avance seul."
    phrase: "Chaque hôte à son rythme."
---

## Définition

La stratégie **`free`** laisse **chaque machine avancer à son rythme**, sans attendre les autres entre deux tâches.

## Analogie

Un examen où chacun passe à la question suivante dès qu'il a fini.

## En pratique

```yaml
- hosts: web
  strategy: free   # pas d'attente entre les hôtes
  tasks:
    - ansible.builtin.ping:
```

## Pièges courants

- L'utiliser quand une tâche dépend de l'avancement des autres hôtes.
- Croire qu'elle augmente le parallélisme : `forks` le limite toujours.

## À retenir

- Chaque hôte à son rythme.
- `linear` est le défaut.
