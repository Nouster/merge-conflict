---
mot: CODEGEN
titre: Génération de code
niveau: 2
voir_aussi: [OPENAPI, SWAGGER, DOCUMENTATION]
docs:
  - titre: OpenAPI Generator
    url: https://openapi-generator.tech/
defis:
  - affirmation: "Le code généré depuis OpenAPI se modifie à la main."
    reponse: faux
    explication: "Il est écrasé à la génération suivante."
    phrase: "Le code généré est écrasé à chaque génération : on modifie le fichier source."
  - affirmation: "Un même fichier OpenAPI génère des clients en plusieurs langages."
    reponse: vrai
    explication: "Java, TypeScript, Python…"
    phrase: "Un même fichier OpenAPI génère des clients en plusieurs langages."
---

## Définition

La **génération de code** (codegen) produit un client ou un squelette de serveur à partir d'un **fichier OpenAPI**. Les classes, appels et modèles sont écrits par l'outil, dans de nombreux langages. Le fichier devient la **source de vérité**.

## Analogie

Un moule à gâteau : on change le moule, pas chaque gâteau.

## En pratique

```bash
openapi-generator-cli generate -i api.yaml -g java -o client-java
openapi-generator-cli generate -i api.yaml -g typescript-fetch -o client-ts
```

## Pièges courants

- Modifier le code généré à la main, puis tout perdre à la génération suivante.
- Générer depuis un fichier OpenAPI qui ne correspond plus à l'API réelle.

## À retenir

- Le code généré est écrasé à chaque génération : on modifie le fichier source.
- Un même fichier OpenAPI génère des clients en plusieurs langages.
