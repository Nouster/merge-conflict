---
mot: HANDLER
titre: Handler
niveau: 2
voir_aussi: [TACHE, ROLE, NOTIFY]
docs:
  - titre: Documentation d'Ansible – Les handlers
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_handlers.html
defis:
  - affirmation: "Un handler s'exécute dès que la tâche qui le notifie est terminée."
    reponse: faux
    explication: "Il attend la fin du play, sauf avec `meta: flush_handlers`."
    phrase: "Croire qu'il s'exécute tout de suite : il attend la fin du play, sauf avec `meta: flush_handlers`."
  - affirmation: "Un handler notifié trois fois ne s'exécute qu'une fois par play."
    reponse: vrai
    explication: "Il évite ainsi plusieurs redémarrages inutiles."
    phrase: "Une seule fois, en fin de play, même notifié plusieurs fois."
---

## Définition

Un **handler** est une tâche spéciale qui ne s'exécute que si une autre tâche **a changé quelque chose** et l'a notifié. Il tourne **une seule fois**, à la fin du play : idéal pour un redémarrage.

## Analogie

Le coup de sonnette du cuisinier : il ne sonne qu'une fois à la fin, même si plusieurs plats ont été modifiés.

## En pratique

```yaml
tasks:
  - name: Copier la configuration
    ansible.builtin.template:
      src: nginx.conf.j2
      dest: /etc/nginx/nginx.conf
    notify: Recharger nginx
handlers:
  - name: Recharger nginx
    ansible.builtin.service:
      name: nginx
      state: reloaded
```

## Pièges courants

- Croire qu'il s'exécute tout de suite : il attend la fin du play, sauf avec `meta: flush_handlers`.
- Écrire un nom différent dans `notify` et dans le handler : Ansible ne le trouve pas et le play s'arrête.

## À retenir

- Ne s'exécute que si une tâche a changé quelque chose.
- Une seule fois, en fin de play, même notifié plusieurs fois.
