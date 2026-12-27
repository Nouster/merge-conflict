---
mot: REDOC
titre: Rendu de documentation
niveau: 2
voir_aussi: [RAML, SERVERS]
docs:
  - titre: Documentation officielle
    url: https://redocly.com/
defis:
  - reponse: vrai
    affirmation: "Redoc transforme un fichier OpenAPI en page de documentation."
    explication: "Il met en forme la spécification existante."
    phrase: "Redoc transforme un fichier OpenAPI en page de documentation."
  - reponse: faux
    affirmation: "Redoc remplace le fichier OpenAPI par sa propre syntaxe."
    explication: "Redoc affiche la spécification telle quelle ; il ne corrige pas un fichier incomplet."
    phrase: "Redoc affiche la spécification telle quelle ; il ne corrige pas un fichier incomplet."
---

## Définition

**Redoc** est un générateur qui transforme un fichier OpenAPI en page de documentation lisible, avec navigation et exemples. Il est édité par Redocly.

## Analogie

C'est un imprimeur qui met en page le manuscrit de l'auteur, sans en changer le texte.

## En pratique

```bash
npx @redocly/cli build-docs openapi.yaml -o index.html
echo "Ouvrir index.html dans le navigateur"
```

## Pièges courants

- Redoc affiche la spécification telle quelle ; il ne corrige pas un fichier incomplet.
- Une page générée n'est à jour que si le fichier OpenAPI est régénéré.

## À retenir

- Redoc transforme un fichier OpenAPI en page de documentation.
- Redoc est publié par Redocly.
