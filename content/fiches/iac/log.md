---
mot: LOG
titre: Journal d'exécution
niveau: 3
voir_aussi: [METRICS, DECRYPT]
docs:
  - titre: "Documentation d'Ansible – Journalisation"
    url: https://docs.ansible.com/ansible/latest/reference_appendices/logging.html
defis:
  - affirmation: "Ansible écrit un journal dans un fichier sans aucun réglage."
    reponse: faux
    explication: "Il faut définir `log_path`."
    phrase: "Sans `log_path`, pas de fichier journal."
  - affirmation: "`no_log: true` masque les valeurs d'une tâche dans la sortie."
    reponse: vrai
    explication: "Utile pour les mots de passe."
    phrase: "`no_log` protège les secrets."
---

## Définition

Un **log** est un journal où un programme note **ce qui s'est passé**, ligne après ligne. Il sert à comprendre une panne après coup.

## Analogie

Le carnet de bord d'un bateau : on le relit quand quelque chose a mal tourné.

## En pratique

```ini
# ansible.cfg
[defaults]
# chemin du journal
log_path = ./executions.txt
```

## Pièges courants

- Y laisser des mots de passe.
- Croire qu'il est activé par défaut.

## À retenir

- Sans `log_path`, pas de fichier journal.
- `no_log` protège les secrets.
