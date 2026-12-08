---
mot: NOTIFY
titre: Notify
niveau: 3
voir_aussi: [HANDLER, TACHE, CHANGED]
docs:
  - titre: Documentation d'Ansible – Les handlers
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_handlers.html
defis:
  - affirmation: "Un `notify` déclenche le handler même si la tâche n'a rien changé."
    reponse: faux
    explication: "Pas de changement, pas de notification."
    phrase: "Seulement si la tâche a changé quelque chose."
  - affirmation: "`notify` accepte une liste de handlers."
    reponse: vrai
    explication: "Ils s'exécutent à la fin du play, dans l'ordre de leur définition."
    phrase: "Accepte une liste de handlers."
---

## Définition

**`notify`** relie une tâche à un **handler** : si la tâche a **changé quelque chose**, le handler est prévenu et s'exécutera en fin de play. Sans changement, rien n'est notifié.

## Analogie

Un détecteur qui ne sonne que lorsqu'il y a eu du mouvement.

## En pratique

```yaml
tasks:
  - name: Copier nginx.conf
    ansible.builtin.copy:
      src: nginx.conf
      dest: /etc/nginx/nginx.conf
    notify:
      - Valider la configuration
      - Recharger nginx
```

## Pièges courants

- Attendre une notification d'une tâche qui n'a rien changé : pas de `changed`, pas de handler.
- Notifier un nom approximatif : il doit correspondre exactement au `name:` du handler.

## À retenir

- Lie une tâche à un handler.
- Seulement si la tâche a changé quelque chose.
- Accepte une liste de handlers.
