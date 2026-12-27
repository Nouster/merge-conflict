---
mot: CRON
titre: "Module cron"
niveau: 1
voir_aussi: [SERVICE, TACHE]
docs:
  - titre: "Documentation d'Ansible – Module cron"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/cron_module.html
defis:
  - affirmation: "Le module `cron` exécute la commande immédiatement."
    reponse: faux
    explication: "Il inscrit la tâche dans la crontab ; elle s'exécutera à l'heure prévue."
    phrase: "Croire que la tâche `cron` lance la commande tout de suite : elle la planifie."
  - affirmation: "Le paramètre `name` permet au module de retrouver sa ligne."
    reponse: vrai
    explication: "Il l'écrit en commentaire au-dessus de la tâche."
    phrase: "Le module `cron` planifie une commande, repérée par `name`."
---

## Définition

Le module **`cron`** **gère les tâches planifiées** d'une crontab : il les ajoute, les modifie ou les retire.

## Analogie

Régler un réveil : il sonnera à l'heure dite, pas au moment du réglage.

## En pratique

```yaml
- name: Sauvegarde nocturne
  ansible.builtin.cron:
    name: sauvegarde
    hour: "2"
    minute: "0"
    job: /usr/local/bin/sauvegarde.sh
```

## Pièges courants

- Croire que la tâche `cron` lance la commande tout de suite : elle la planifie.
- Oublier `minute` : la commande tourne alors à chaque minute de l'heure choisie.

## À retenir

- Le module `cron` planifie une commande, repérée par `name`.
- `state: absent` retire la tâche.
