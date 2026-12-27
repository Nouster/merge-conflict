---
mot: CRONTAB
titre: crontab
niveau: 2
voir_aussi: [CRON, SYSTEMD]
docs:
  - titre: "Manuel Linux – crontab(5)"
    url: https://man7.org/linux/man-pages/man5/crontab.5.html
defis:
  - affirmation: "Les tâches d'une crontab héritent de tout l'environnement de ton terminal."
    reponse: faux
    explication: "cron fournit un environnement minimal."
    phrase: "Compter sur son `PATH` habituel : cron en a un très réduit."
  - affirmation: "Chaque utilisateur peut avoir sa propre crontab."
    reponse: vrai
    explication: "`crontab -e` modifie la sienne."
    phrase: "La crontab liste les tâches planifiées d'un utilisateur."
---

## Définition

La **crontab** est la **table des tâches planifiées d'un utilisateur**. Le démon cron la lit et lance chaque commande à l'heure dite.

## Analogie

Un réveil à plusieurs sonneries, chacune avec sa consigne.

## En pratique

```yaml
- ansible.builtin.cron:        # gère une ligne de crontab
    name: sauvegarde
    hour: "3"
    minute: "0"
    job: /opt/backup.sh
```

## Pièges courants

- Compter sur son `PATH` habituel : cron en a un très réduit.
- Oublier `minute` avec le module `cron` : la valeur `*` lance la tâche chaque minute.

## À retenir

- La crontab liste les tâches planifiées d'un utilisateur.
- Cinq champs, puis la commande.
