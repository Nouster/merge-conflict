---
mot: POLL
titre: poll (tâche asynchrone)
niveau: 2
voir_aussi: [INCLUDE]
docs:
  - titre: Documentation d'Ansible – Tâches asynchrones
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_async.html
defis:
  - affirmation: "Avec poll à 0, Ansible attend la fin de la tâche asynchrone."
    reponse: faux
    explication: "Il passe aussitôt à la suite."
    phrase: "Croire que poll à 0 attend : la tâche part sans suivi."
  - affirmation: "Une valeur de poll positive fixe l'intervalle entre deux vérifications."
    reponse: vrai
    explication: "Il s'exprime en secondes."
    phrase: "poll donne la fréquence de vérification."
---

## Définition

**`poll`** fixe **tous les combien de secondes** Ansible vérifie une tâche lancée avec `async`. À `0`, Ansible n'attend pas et continue.

## Analogie

Aller voir régulièrement si la machine à laver a fini, ou la lancer et partir.

## En pratique

```yaml
- ansible.builtin.command: /opt/sauvegarde.sh
  async: 600   # durée maximale
  poll: 10     # vérifier toutes les 10 s
```

## Pièges courants

- Croire que poll à 0 attend : la tâche part sans suivi.
- Choisir une durée `async` trop courte : la tâche échoue.

## À retenir

- poll donne la fréquence de vérification.
- `poll` : intervalle de vérification.
