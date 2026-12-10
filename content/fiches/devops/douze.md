---
mot: DOUZE
titre: Les douze facteurs
niveau: 2
voir_aussi: [CODEBASE, PARAMETRAGE, SANSETAT]
docs:
  - titre: The Twelve-Factor App
    url: https://12factor.net/fr/
defis:
  - affirmation: "Les douze facteurs ne valent que pour Heroku."
    reponse: faux
    explication: "Ils valent pour toute appli déployée dans le cloud."
    phrase: "Ils valent pour toute appli déployée dans le cloud."
  - affirmation: "La méthode a été publiée par Adam Wiggins, de Heroku, en 2011."
    reponse: vrai
    explication: "Elle vient de leur expérience."
    phrase: "La méthode a été publiée par Adam Wiggins, de Heroku, en 2011."
---

## Définition

**The Twelve-Factor App** est une méthode en **douze règles** pour des applis faciles à déployer et à faire grandir : une base de code, la config dans l'environnement, des processus sans état, les logs en flux…

## Analogie

Le code de la route : douze règles simples, et tout le monde roule sur la même route.

## En pratique

```bash
# trois facteurs en une ligne : config dans l'env, processus sans état, logs sur stdout
PORT=8080 DATABASE_URL=postgres://db/boutique java -jar boutique.jar
```

## Pièges courants

- Les appliquer à la lettre sans comprendre le problème que chacun résout.
- Croire qu'ils ne concernent que les conteneurs.

## À retenir

- La méthode a été publiée par Adam Wiggins, de Heroku, en 2011.
- Ils valent pour toute appli déployée dans le cloud.
