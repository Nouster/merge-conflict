---
mot: MEMORY
titre: "Mémoire vive d'un broker"
niveau: 3
voir_aussi: [PROFILER, LAG]
docs:
  - titre: "RabbitMQ – alarmes mémoire"
    url: https://www.rabbitmq.com/docs/memory-alarms
defis:
  - affirmation: "Au seuil mémoire, un broker bloque les publications."
    reponse: vrai
    explication: "Le blocage protège le nœud, mais ralentit les producteurs."
    phrase: "Croire qu'un broker plein de RAM continue de publier : au seuil, les publications sont bloquées."
  - affirmation: "Un broker continue de publier quand sa mémoire est pleine."
    reponse: faux
    explication: "Au seuil, il bloque les publications pour protéger le nœud."
    phrase: "Oublier que la mémoire se libère avec les acquittements : des messages non acquittés la gardent occupée."
---

## Définition

La **mémoire vive** (RAM) d'un broker sert aux messages en attente. Quand elle atteint un seuil, le broker bloque les publications pour ne pas tomber, ce qui ralentit tous les producteurs.

## Analogie

Un entrepôt dont la porte se ferme quand il est plein : les livreurs attendent dehors pour protéger le stock.

## En pratique

```bash
rabbitmq-diagnostics memory_breakdown
rabbitmqctl status | grep memory
```

## Pièges courants

- Croire qu'un broker plein de RAM continue de publier : au seuil, les publications sont bloquées.
- Oublier que la mémoire se libère avec les acquittements : des messages non acquittés la gardent occupée.

## À retenir

- Au seuil mémoire, le broker bloque les publications.
- Des messages non acquittés occupent la mémoire.
