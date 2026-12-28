---
mot: STARTING
titre: "Hook de démarrage"
niveau: 3
voir_aussi: ["READY", "BEANS"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Ce hook est appelé avant la création des beans."
    reponse: vrai
    explication: "C'est le tout premier point d'extension du lancement."
    phrase: "Il se déclenche avant tous les beans"
  - affirmation: "Un @EventListener standard reçoit ce hook sans configuration."
    reponse: faux
    explication: "Il faut un SpringApplicationRunListener enregistré."
    phrase: "Pour écouter si tôt, il faut un SpringApplicationRunListener"
---

## Définition

Méthode `starting` de `SpringApplicationRunListener`, appelée **en tout premier** au lancement, avant l'environnement et les beans.

## Analogie

Le coup de sifflet de l'arbitre, avant même que les joueurs entrent sur le terrain.

## En Java

```java
public class MonListener implements SpringApplicationRunListener {
    @Override
    public void starting(ConfigurableBootstrapContext ctx) { // appelé en premier
    }
}
```

## Pièges courants

- L'écouter avec `@EventListener` : les beans n'existent pas encore.
- Vouloir y lire la configuration : l'environnement n'est pas prêt.

## À retenir

- Il se déclenche avant tous les beans
- Pour écouter si tôt, il faut un SpringApplicationRunListener
