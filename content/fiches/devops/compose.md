---
mot: COMPOSE
titre: Docker Compose
niveau: 2
voir_aussi: [DOCKER, VOLUME, YAML, CONTENEUR]
docs:
  - titre: Documentation Docker – Docker Compose
    url: https://docs.docker.com/compose/
defis:
  - affirmation: "Entre conteneurs Compose, on utilise le nom du service plutôt que `localhost`."
    reponse: vrai
    explication: "Chaque conteneur a son propre localhost."
    phrase: "Utiliser `localhost` entre conteneurs : chaque conteneur a son propre localhost, on utilise le nom du service."
  - affirmation: "`depends_on` attend que la base soit prête à répondre."
    reponse: faux
    explication: "Il attend seulement qu'elle démarre."
    phrase: "Croire que `depends_on` attend que la base soit prête : il attend seulement qu'elle démarre."
---

## Définition

**Docker Compose** décrit dans un seul fichier (`compose.yaml`) plusieurs conteneurs qui fonctionnent ensemble : l'application, sa base de données, un cache. `docker compose up` les démarre tous, sur un réseau commun où ils se trouvent par leur nom de service. Idéal pour le développement et les tests d'intégration.

## Analogie

Le plan de table d'un dîner : un seul document dit qui vient, où chacun s'assoit et qui est à côté de qui.

## En pratique

```yaml
services:
  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      DB_URL: jdbc:postgresql://db:5432/boutique     # « db » = nom du service
    depends_on:
      - db
  db:
    image: postgres:16
    environment:
      POSTGRES_DB: boutique
      POSTGRES_PASSWORD: dev
    volumes:
      - donnees:/var/lib/postgresql/data
volumes:
  donnees:
```

## Pièges courants

- Utiliser `localhost` entre conteneurs : chaque conteneur a son propre localhost, on utilise le nom du service.
- Croire que `depends_on` attend que la base soit prête : il attend seulement qu'elle démarre.
- Mettre les vrais mots de passe de production dans le fichier.

## À retenir

- Plusieurs conteneurs, un fichier, une commande.
- Les services se trouvent par leur nom.
- Parfait en développement.
