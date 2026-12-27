---
mot: PROCESS
titre: "Processus"
niveau: 1
voir_aussi: [HTTPS, REMOTE, STOP]
docs:
  - titre: "www.kernel.org – Processus"
    url: https://www.kernel.org/doc/html/latest/
defis:
  - affirmation: "Un conteneur s'arrête si son processus principal meurt."
    reponse: vrai
    explication: "Le système lui donne un PID."
    phrase: "Programme en cours."
  - affirmation: "`kill` tue toujours brutalement un processus."
    reponse: faux
    explication: "Un processus mort dans un conteneur arrête le conteneur."
    phrase: "`kill` n'est pas forcément brutal : par défaut il demande poliment l'arrêt."
---

## Définition

Un **processus** est un programme en cours d'exécution. Le système lui donne un PID.

## Analogie

La recette en train d'être cuisinée.

## En pratique

```bash
ps aux | grep nginx
kill 4242   # demande l'arrêt
```

## Pièges courants

- `kill` n'est pas forcément brutal : par défaut il demande poliment l'arrêt.
- Un processus mort dans un conteneur arrête le conteneur.

## À retenir

- Programme en cours.
- Identifié par un PID.
