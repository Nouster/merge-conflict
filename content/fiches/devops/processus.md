---
mot: PROCESSUS
titre: Processus
niveau: 2
voir_aussi: [SANSETAT, CONTENEUR, PS]
docs:
  - titre: The Twelve-Factor App – VIII. Concurrence
    url: https://12factor.net/fr/concurrency
defis:
  - affirmation: "Pour tenir plus de charge, on agrandit toujours le même processus."
    reponse: faux
    explication: "On en lance plusieurs."
    phrase: "Pour tenir plus de charge, on lance plusieurs processus."
  - affirmation: "Un processus a un numéro, le PID."
    reponse: vrai
    explication: "Le système s'en sert pour l'arrêter."
    phrase: "Un processus a un numéro, le PID."
---

## Définition

Un **processus** est un **programme en cours d'exécution**, avec son numéro (PID), sa mémoire et ses fichiers ouverts. Les douze facteurs lancent l'appli comme un ou plusieurs processus sans état.

## Analogie

Une recette (le programme) et le plat en train de cuire (le processus).

## En pratique

```bash
ps aux | grep java        # liste les processus Java
kill -TERM 4242           # demande poliment au PID 4242 de s'arrêter
```

## Pièges courants

- Tuer un processus avec `kill -9` sans lui laisser le temps de finir.
- Garder des données importantes dans la mémoire d'un seul processus.

## À retenir

- Un processus a un numéro, le PID.
- Pour tenir plus de charge, on lance plusieurs processus.
