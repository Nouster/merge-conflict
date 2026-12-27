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
    phrase: "Les arguments remplacent les fichiers de config mais sans effet sur le port."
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

- Les arguments remplacent les fichiers de config mais sans effet sur le port.
- Les arguments doivent être écrits dans le code.

## À retenir

- Donnés au lancement
- Priorité sur les fichiers de config
