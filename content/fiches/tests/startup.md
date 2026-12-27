---
mot: STARTUP
titre: "Startup (démarrage)"
niveau: 2
voir_aussi: [LOAD, TIMEOUT, DATABASE]
docs:
  - titre: "Testcontainers – Startup and waits"
    url: https://java.testcontainers.org/features/startup_and_waits/
defis:
  - affirmation: "Un processus lancé n'est pas forcément prêt à répondre."
    reponse: vrai
    explication: "D'où les stratégies d'attente."
    phrase: "Lancé ne veut pas dire prêt."
  - affirmation: "Une pause fixe est le moyen le plus fiable d'attendre un service."
    reponse: faux
    explication: "Elle est trop courte ou trop longue : mieux vaut guetter un signal."
    phrase: "Attendre un service avec une pause fixe au lieu d'un signal « prêt »."
---

## Définition

Le **startup** est **la phase de démarrage** d'une application ou d'un service, avant qu'il soit prêt à répondre. En intégration, il coûte souvent plus que les tests eux-mêmes.

## Analogie

Un four qu'on préchauffe : rien ne cuit encore, mais il faut attendre.

## En Java

```java
import java.time.Duration;
import java.time.Instant;

class Demarrage {
    public static void main(String[] args) {
        Instant debut = Instant.now();
        new StringBuilder("application"); // ici : ce qu'on démarre
        System.out.println(Duration.between(debut, Instant.now()));
    }
}
```

## Pièges courants

- Attendre un service avec une pause fixe au lieu d'un signal « prêt ».
- Croire qu'un processus lancé est déjà capable de répondre.

## À retenir

- Lancé ne veut pas dire prêt.
- Partager un service démarré évite de repayer son coût.
