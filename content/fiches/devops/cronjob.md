---
mot: CRONJOB
titre: CronJob
niveau: 3
voir_aussi: [CRON, SCHEDULE, POD]
docs:
  - titre: Kubernetes – CronJob
    url: https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/
defis:
  - affirmation: "Un CronJob tourne en continu et attend son heure."
    reponse: faux
    explication: "Il crée un pod à chaque lancement."
    phrase: "Un CronJob crée un pod à chaque lancement."
  - affirmation: "`concurrencyPolicy: Forbid` empêche deux exécutions en même temps."
    reponse: vrai
    explication: "La suivante est sautée."
    phrase: "`concurrencyPolicy: Forbid` empêche deux exécutions en même temps."
---

## Définition

Un **CronJob** lance un **pod à heure fixe**, selon une expression cron : un export chaque nuit, un nettoyage chaque semaine. Le pod s'arrête une fois la tâche finie.

## Analogie

Le réveil programmé d'une cafetière : à 7 h, un café, puis elle s'éteint.

## En pratique

```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: export-nuit
spec:
  schedule: "0 3 * * *"
  concurrencyPolicy: Forbid
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: export
              image: ghcr.io/acme/export:1.0
```

## Pièges courants

- Laisser deux exécutions se chevaucher sur les mêmes données.
- Oublier le fuseau horaire de l'horaire.

## À retenir

- Un CronJob crée un pod à chaque lancement.
- `concurrencyPolicy: Forbid` empêche deux exécutions en même temps.
