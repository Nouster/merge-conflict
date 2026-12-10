---
mot: MULTISTAGE
titre: Build multi-étapes
niveau: 2
voir_aussi: [DOCKERFILE, DISTROLESS, TARGET]
docs:
  - titre: Docker Docs – Multi-stage builds
    url: https://docs.docker.com/build/building/multi-stage/
defis:
  - affirmation: "L'image finale d'un build multi-étapes contient Maven."
    reponse: faux
    explication: "Seule la dernière étape est gardée."
    phrase: "Seule la dernière étape est gardée dans l'image finale."
  - affirmation: "`COPY --from=build` récupère un fichier d'une étape précédente."
    reponse: vrai
    explication: "Juste le `.jar`."
    phrase: "`COPY --from=build` récupère un fichier d'une étape précédente."
---

## Définition

Un **build multi-étapes** enchaîne plusieurs `FROM` dans le même Dockerfile : on **compile** dans une image lourde (JDK, Maven), puis on **copie seulement le résultat** dans une image légère (JRE).

## Analogie

Cuisiner dans la cuisine, servir dans la salle : les casseroles restent en cuisine.

## En pratique

```dockerfile
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY . .
RUN mvn -B package -DskipTests

FROM eclipse-temurin:21-jre
COPY --from=build /src/target/boutique.jar /app.jar
CMD ["java", "-jar", "/app.jar"]
```

## Pièges courants

- Tout faire dans une seule étape : l'image embarque Maven et le code source.
- Oublier de nommer les étapes (`AS build`) et s'y perdre.

## À retenir

- Seule la dernière étape est gardée dans l'image finale.
- `COPY --from=build` récupère un fichier d'une étape précédente.
