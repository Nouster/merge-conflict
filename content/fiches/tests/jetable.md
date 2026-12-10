---
mot: JETABLE
titre: Environnement jetable
niveau: 3
voir_aussi: [CONTAINERS, NETTOYAGE, EMBARQUEE]
docs:
  - titre: Testcontainers – Documentation Java
    url: https://java.testcontainers.org/
defis:
  - affirmation: "Un environnement de test partagé par toute l'équipe est plus fiable qu'un environnement jetable."
    reponse: faux
    explication: "Chacun y laisse des traces."
    phrase: "Un environnement jetable se recrée neuf à chaque exécution."
  - affirmation: "Un environnement jetable se recrée neuf à chaque exécution."
    reponse: vrai
    explication: "Aucun reste d'une exécution précédente."
    phrase: "Un environnement partagé accumule les traces de chacun."
---

## Définition

Un environnement **jetable** est créé pour un test (ou une exécution de la CI) puis **détruit** : une base dans un conteneur, un dossier temporaire. Il part **toujours neuf**, et on peut le casser sans regret.

## Analogie

Des gobelets en carton pour une fête : pas de vaisselle à laver, pas de verre sale d'hier.

## En pratique

```bash
# Une base PostgreSQL jetable, le temps des tests, puis supprimée (--rm)
docker run --rm -d --name base-test -e POSTGRES_PASSWORD=test -p 5433:5432 postgres:16
mvn verify
docker stop base-test
```

## Pièges courants

- Partager une base de test entre développeurs : chacun y laisse des traces.
- Garder des données à la main dans un environnement censé être jetable.

## À retenir

- Un environnement jetable se recrée neuf à chaque exécution.
- Un environnement partagé accumule les traces de chacun.
