---
mot: ARGS
titre: "Arguments (args)"
niveau: 1
voir_aussi: ["ROW", "PREFIX"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "--server.port=9090 surcharge le port défini dans les fichiers."
    reponse: vrai
    explication: "Les arguments de ligne de commande ont une priorité élevée."
    phrase: "Donnés au lancement"
  - affirmation: "Spring ne peut pas lire les arguments de ligne de commande."
    reponse: faux
    explication: "Spring Boot les lit automatiquement."
    phrase: "Croire que les arguments n'agissent pas sur le port : `--server.port=9000` le change."
---

## Définition

Les **arguments** sont les valeurs passées au lancement, reçues par `main(String[] args)`.

## Analogie

Comme les options écrites après une commande dans le terminal.

## En pratique

```bash
# lance l'application avec un autre port
java -jar app.jar --server.port=9090
```

## Pièges courants

- Croire que les arguments n'agissent pas sur le port : `--server.port=9000` le change.
- Les écrire dans le code : ils se passent au lancement, après le nom du jar.

## À retenir

- Donnés au lancement
- Priorité sur les fichiers de config
