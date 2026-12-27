---
mot: RULEBOOK
titre: Rulebook
niveau: 3
voir_aussi: [PROMPT, LOG]
docs:
  - titre: "Documentation d'ansible-rulebook"
    url: https://ansible.readthedocs.io/projects/rulebook/en/stable/
defis:
  - affirmation: "Un rulebook s'exécute une fois, puis s'arrête, comme un playbook."
    reponse: faux
    explication: "Il écoute des sources d'événements en continu."
    phrase: "Un rulebook attend les événements."
  - affirmation: "Un rulebook peut lancer un playbook quand une condition est remplie."
    reponse: vrai
    explication: "`run_playbook` est l'une de ses actions."
    phrase: "Événement, condition, action."
---

## Définition

Un **rulebook** décrit, pour Event-Driven Ansible, des **sources d'événements**, des conditions et les actions à lancer.

## Analogie

Un détecteur de fumée : il veille, et agit seulement quand il se passe quelque chose.

## En pratique

```yaml
- name: Surveiller
  hosts: all
  sources:
    - ansible.eda.webhook:
        port: 5000
  rules:
    - name: Alerte
      condition: event.payload.status == "down"
      action: {run_playbook: {name: relancer.yml}}
```

## Pièges courants

- Le lancer avec `ansible-playbook` au lieu d'`ansible-rulebook`.
- Écrire une condition si large qu'elle relance sans cesse.

## À retenir

- Un rulebook attend les événements.
- Événement, condition, action.
