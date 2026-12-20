---
mot: SHUTDOWN
titre: Shutdown
niveau: 3
voir_aussi: [GRACEFUL, DESTROY, CYCLE]
docs:
  - titre: Spring Boot – Application Exit
    url: https://docs.spring.io/spring-boot/reference/features/spring-application.html#features.spring-application.application-exit
defis:
  - affirmation: "`kill -9` laisse le temps aux beans de se fermer proprement."
    reponse: faux
    explication: "Il tue le processus sans exécuter les méthodes de fin."
    phrase: "Utiliser `kill -9` en routine : connexions et fichiers sont laissés dans un état incertain."
  - affirmation: "`SIGTERM` déclenche la fermeture propre du contexte."
    reponse: vrai
    explication: "Boot enregistre un hook d'arrêt."
    phrase: "`SIGTERM` pour une fermeture propre."
---

## Définition

L'**arrêt** (shutdown) est la **phase qui ferme le contexte** : à la réception de `SIGTERM`, Boot déclenche les méthodes de fin des beans. Un `kill -9`, lui, tue le processus sans rien exécuter.

## Analogie

Éteindre l'ordinateur par le menu plutôt qu'en tirant sur la prise.

## En pratique

```bash
kill -15 $PID      # SIGTERM : fermeture propre
# kill -9 $PID     # SIGKILL : aucune méthode de fin n'est appelée
```

## Pièges courants

- Utiliser `kill -9` en routine : connexions et fichiers sont laissés dans un état incertain.
- Une méthode de fin trop lente : l'orchestrateur finit par tuer le processus.

## À retenir

- `SIGTERM` pour une fermeture propre.
- Éviter `kill -9`.
