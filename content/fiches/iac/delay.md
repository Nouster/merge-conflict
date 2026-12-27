---
mot: DELAY
titre: delay
niveau: 2
voir_aussi: [RETRIES, UNTIL, TACHE]
docs:
  - titre: "Documentation d'Ansible – Boucles et `until`"
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_loops.html
defis:
  - affirmation: "`delay` retarde le premier essai de la tâche."
    reponse: faux
    explication: "Il s'applique entre deux essais."
    phrase: "Croire que `delay` retarde le démarrage : il espace seulement les essais."
  - affirmation: "`delay` est le nombre de secondes d'attente entre deux essais."
    reponse: vrai
    explication: "Il accompagne `until` et `retries`."
    phrase: "`delay` : les secondes entre deux essais."
---

## Définition

**`delay`** fixe les **secondes d'attente entre deux essais** d'une tâche avec `until`. Il laisse au service le temps de démarrer.

## Analogie

Attendre un peu avant de sonner de nouveau à la porte.

## En pratique

```yaml
- ansible.builtin.command: pg_isready
  register: base
  until: base.rc == 0
  retries: 12
  delay: 5           # 5 secondes entre deux essais
```

## Pièges courants

- Croire que `delay` retarde le démarrage : il espace seulement les essais.
- Le confondre avec `retries`, qui compte les essais.

## À retenir

- `delay` : les secondes entre deux essais.
- 5 secondes par défaut.
