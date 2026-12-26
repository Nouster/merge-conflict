---
mot: DAEMON
titre: "Daemon"
niveau: 1
voir_aussi: [PROD, START, DEV]
docs:
  - titre: "Docker Docs – Daemon"
    url: https://docs.docker.com/reference/cli/dockerd/
defis:
  - affirmation: "Un daemon tourne sans terminal, en arrière-plan."
    reponse: vrai
    explication: "Personne ne le pilote au clavier."
    phrase: "Programme de fond."
  - affirmation: "Fermer son terminal arrête le daemon Docker."
    reponse: faux
    explication: "S'il tombe, tous ses clients échouent."
    phrase: "Fermer le terminal n'arrête pas un daemon : il faut le service."
---

## Définition

Un **daemon** tourne en arrière-plan et attend des demandes. Personne ne le pilote au clavier.

## Analogie

Le veilleur de nuit d'un immeuble.

## En pratique

```bash
systemctl status docker   # le daemon dockerd
```

## Pièges courants

- Fermer le terminal n'arrête pas un daemon : il faut le service.
- S'il tombe, tous ses clients échouent.

## À retenir

- Programme de fond.
- Géré par le système de services.
