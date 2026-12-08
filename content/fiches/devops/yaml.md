---
mot: YAML
titre: YAML
niveau: 2
voir_aussi: [PIPELINE, KUBERNETES, COMPOSE]
docs:
  - titre: Spécification YAML
    url: https://yaml.org/spec/1.2.2/
defis:
  - affirmation: "En YAML, `1.10` sans guillemets reste `1.10`."
    reponse: faux
    explication: "Il devient `1.1`."
    phrase: "Oublier les guillemets : `1.10` devient `1.1`, et en YAML 1.1 `no` peut devenir `false`."
  - affirmation: "L'indentation YAML se fait avec des espaces."
    reponse: vrai
    explication: "Mélanger avec des tabulations casse la lecture."
    phrase: "Indentation par espaces."
---

## Définition

**YAML** est un format de configuration lisible, basé sur l'**indentation** (des espaces, jamais de tabulations). On y écrit des **clés : valeurs**, des listes (`- élément`) et des objets imbriqués. GitHub Actions, Kubernetes, Docker Compose et Spring Boot (`application.yml`) l'utilisent.

## Analogie

Un plan de table écrit avec des retraits : la table, puis en retrait les invités, puis en retrait leur menu. Un retrait de travers et quelqu'un change de table.

## En pratique

```yaml
# application.yml (Spring Boot)
server:
  port: 8080
spring:
  datasource:
    url: jdbc:postgresql://db:5432/boutique
    username: app
features:
  - fiches
  - notions
version: "1.10"     # entre guillemets, sinon c'est le nombre 1.1
```

## Pièges courants

- Mélanger tabulations et espaces : erreur de lecture.
- Oublier les guillemets : `1.10` devient `1.1`, et en YAML 1.1 `no` peut devenir `false`.
- Une indentation décalée d'un espace qui change toute la structure.

## À retenir

- Indentation par espaces.
- `clé: valeur`, `- élément`.
- Guillemets pour les valeurs ambiguës.
