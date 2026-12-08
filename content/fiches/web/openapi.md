---
mot: OPENAPI
titre: OpenAPI
niveau: 2
voir_aussi: [ENDPOINT, VERSIONING, REST]
docs:
  - titre: OpenAPI Initiative – Spécification OpenAPI
    url: https://spec.openapis.org/oas/latest.html
defis:
  - affirmation: "OpenAPI et Swagger UI sont la même chose."
    reponse: faux
    explication: "OpenAPI est le format ; Swagger UI est un outil qui l'affiche."
    phrase: "Confondre OpenAPI (le format) et Swagger UI (un outil qui l'affiche)."
  - affirmation: "On peut générer la documentation d'une API à partir de son fichier OpenAPI."
    reponse: vrai
    explication: "Mais aussi des clients et des tests."
    phrase: "On en génère documentation, clients et tests."
---

## Définition

**OpenAPI** est un format standard, en YAML ou en JSON, qui décrit une API REST : ses endpoints, leurs paramètres, les corps attendus et les réponses possibles. Ce **contrat** sert à générer la documentation, des clients et des tests.

## Analogie

Le plan coté d'une maison : tous les artisans travaillent à partir du même document.

## En pratique

```yaml
openapi: 3.1.0
info:
  title: Librairie
  version: 1.0.0
paths:
  /livres/{id}:
    get:
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
      responses:
        "200":
          description: Le livre demandé
        "404":
          description: Livre introuvable
```

## Pièges courants

- Écrire le contrat une fois puis ne plus le mettre à jour : la documentation ment.
- Confondre OpenAPI (le format) et Swagger UI (un outil qui l'affiche).

## À retenir

- Le contrat de l'API, lisible par les humains et les machines.
- On en génère documentation, clients et tests.
