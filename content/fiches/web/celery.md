---
mot: CELERY
titre: "File de tâches Python"
niveau: 3
voir_aussi: [WORKER, QUEUE]
docs:
  - titre: "Celery – documentation"
    url: https://docs.celeryq.dev/
defis:
  - affirmation: "Une tâche Celery s'exécute dans un worker, pas dans le processus web."
    reponse: vrai
    explication: "Le processus web se contente d'envoyer la tâche au broker."
    phrase: "Croire qu'une tâche s'exécute dans le processus web : elle part en file et un worker la prend."
  - affirmation: "Sans worker lancé, les tâches s'exécutent quand même."
    reponse: faux
    explication: "Elles restent dans le broker tant qu'aucun worker ne les consomme."
    phrase: "Oublier de lancer un worker : les tâches s'accumulent dans le broker sans jamais s'exécuter."
---

## Définition

**Celery** est une file de tâches pour Python : l'application envoie des tâches à un broker, et des workers les exécutent en arrière-plan, avec réessais et planification.

## Analogie

Un atelier de réparation : on dépose les appareils à l'accueil, les techniciens les traitent dans l'ordre sans bloquer le guichet.

## En pratique

```bash
celery -A taches worker --loglevel=info
celery -A taches inspect active
```

## Pièges courants

- Croire qu'une tâche s'exécute dans le processus web : elle part en file et un worker la prend.
- Oublier de lancer un worker : les tâches s'accumulent dans le broker sans jamais s'exécuter.

## À retenir

- Une tâche part vers un broker, puis un worker l'exécute.
- Le broker peut être Redis ou RabbitMQ.
